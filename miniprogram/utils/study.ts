import { Word, WordRecord, WrongQuestion, StudySession } from './types';
import { n5Words } from '../data/words';

const STORAGE_KEY = 'japanese_word_learning';

interface StoredData {
  user: any;
  wordRecords: Record<string, WordRecord>;
  wrongQuestions: Record<string, WrongQuestion>;
}

export function getStoredData(): StoredData {
  try {
    const data = wx.getStorageSync(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error('Failed to get stored data:', e);
  }
  return { user: null, wordRecords: {}, wrongQuestions: {} };
}

export function saveStoredData(data: StoredData): void {
  try {
    wx.setStorageSync(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
}

export function initUser(userInfo: any): void {
  const data = getStoredData();
  data.user = {
    openid: userInfo.openid,
    nickname: userInfo.nickname || '用户',
    avatar: userInfo.avatar || '/images/default-avatar.png',
    totalWordsLearned: data.user?.totalWordsLearned || 0,
    correctRate: data.user?.correctRate || 0,
    joinDate: data.user?.joinDate || new Date().toISOString(),
    lastStudyDate: new Date().toISOString().split('T')[0],
    streak: data.user?.streak || 0,
    todayWords: 0,
    todayCorrect: 0
  };
  saveStoredData(data);
}

export function getUser(): any {
  const data = getStoredData();
  return data.user;
}

export function login(): Promise<any> {
  return new Promise((resolve, reject) => {
    wx.login({
      success: (loginRes) => {
        if (loginRes.code) {
          const userInfo = wx.getStorageSync('userInfo') || {};
          initUser({ openid: loginRes.code, ...userInfo });
          resolve(getUser());
        } else {
          reject(new Error('Login failed'));
        }
      },
      fail: reject
    });
  });
}

export function getWordRecord(wordId: string): WordRecord {
  const data = getStoredData();
  return data.wordRecords[wordId] || {
    wordId,
    userId: data.user?.openid || '',
    memoryLevel: 0,
    correctCount: 0,
    wrongCount: 0,
    nextReviewDate: Date.now(),
    lastReviewDate: 0,
    difficulty: 1
  };
}

export function updateWordRecord(wordId: string, correct: boolean): void {
  const data = getStoredData();
  const record = getWordRecord(wordId);
  
  if (correct) {
    record.correctCount++;
    record.memoryLevel = Math.min(3, record.memoryLevel + 1) as 0 | 1 | 2 | 3;
    record.difficulty = Math.max(0.5, record.difficulty - 0.2);
    record.nextReviewDate = Date.now() + getReviewInterval(record.memoryLevel);
  } else {
    record.wrongCount++;
    record.memoryLevel = Math.max(0, record.memoryLevel - 1) as 0 | 1 | 2 | 3;
    record.difficulty = Math.min(2, record.difficulty + 0.3);
    record.nextReviewDate = Date.now() + 60000;
    
    addToWrongQuestions(wordId);
  }
  
  record.lastReviewDate = Date.now();
  data.wordRecords[wordId] = record;
  saveStoredData(data);
  
  updateUserStats(correct);
}

function getReviewInterval(level: number): number {
  const intervals = [60000, 300000, 3600000, 86400000];
  return intervals[level] || 60000;
}

function addToWrongQuestions(wordId: string): void {
  const data = getStoredData();
  if (!data.wrongQuestions[wordId]) {
    data.wrongQuestions[wordId] = {
      wordId,
      userId: data.user?.openid || '',
      wrongCount: 0,
      lastWrongDate: Date.now(),
      mastered: false
    };
  }
  data.wrongQuestions[wordId].wrongCount++;
  data.wrongQuestions[wordId].lastWrongDate = Date.now();
  saveStoredData(data);
}

export function markWrongQuestionMastered(wordId: string): void {
  const data = getStoredData();
  if (data.wrongQuestions[wordId]) {
    data.wrongQuestions[wordId].mastered = true;
    saveStoredData(data);
  }
}

export function getWrongQuestions(): WrongQuestion[] {
  const data = getStoredData();
  return Object.values(data.wrongQuestions).filter(wq => !wq.mastered);
}

export function getWrongQuestionsCount(): number {
  return getWrongQuestions().length;
}

function updateUserStats(correct: boolean): void {
  const data = getStoredData();
  if (!data.user) return;
  
  data.user.todayWords++;
  if (correct) {
    data.user.todayCorrect++;
  }
  
  const totalCorrect = data.user.totalWordsLearned * data.user.correctRate + (correct ? 1 : 0);
  const totalWords = data.user.totalWordsLearned + 1;
  data.user.correctRate = totalCorrect / totalWords;
  
  data.user.totalWordsLearned = totalWords;
  data.user.lastStudyDate = new Date().toISOString().split('T')[0];
  
  saveStoredData(data);
}

export function updateStreak(): void {
  const data = getStoredData();
  if (!data.user) return;
  
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (data.user.lastStudyDate === today) {
    return;
  } else if (data.user.lastStudyDate === yesterday) {
    data.user.streak++;
  } else {
    data.user.streak = 1;
  }
  
  saveStoredData(data);
}

export function getWordsForStudy(level: string, count: number = 10): Word[] {
  const data = getStoredData();
  const allWords = n5Words.filter(w => w.level === level);
  
  const wrongIds = getWrongQuestions().map(wq => wq.wordId);
  const wrongWords = allWords.filter(w => wrongIds.includes(w.id));
  
  const unlearnedWords = allWords.filter(w => {
    const record = data.wordRecords[w.id];
    return !record || record.memoryLevel < 3;
  });
  
  const priorityWords = wrongWords.length > 0 ? wrongWords : unlearnedWords;
  
  const sortedByPriority = priorityWords.sort((a, b) => {
    const recordA = data.wordRecords[a.id];
    const recordB = data.wordRecords[b.id];
    const difficultyA = recordA?.difficulty || 1;
    const difficultyB = recordB?.difficulty || 1;
    return difficultyB - difficultyA;
  });
  
  const shuffled = sortedByPriority.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, shuffled.length || allWords.length));
}

export function generateOptions(correctWord: Word, allWords: Word[]): string[] {
  const options: string[] = [correctWord.meaning];
  const otherWords = allWords.filter(w => w.id !== correctWord.id);
  const shuffled = otherWords.sort(() => Math.random() - 0.5);
  
  for (let i = 0; i < 3 && i < shuffled.length; i++) {
    options.push(shuffled[i].meaning);
  }
  
  while (options.length < 4) {
    options.push('其他选项');
  }
  
  return options.sort(() => Math.random() - 0.5);
}

export function getLevelProgress(level: string): { learned: number; total: number; mastered: number } {
  const data = getStoredData();
  const levelWords = n5Words.filter(w => w.level === level);
  
  let learned = 0;
  let mastered = 0;
  
  levelWords.forEach(word => {
    const record = data.wordRecords[word.id];
    if (record) {
      learned++;
      if (record.memoryLevel >= 3) {
        mastered++;
      }
    }
  });
  
  return {
    learned,
    total: levelWords.length,
    mastered
  };
}

export function getTodayStats(): { words: number; correct: number; rate: number } {
  const user = getUser();
  if (!user) return { words: 0, correct: 0, rate: 0 };
  
  return {
    words: user.todayWords || 0,
    correct: user.todayCorrect || 0,
    rate: user.todayWords > 0 ? Math.round((user.todayCorrect / user.todayWords) * 100) : 0
  };
}

export function resetTodayStats(): void {
  const data = getStoredData();
  if (data.user) {
    data.user.todayWords = 0;
    data.user.todayCorrect = 0;
    saveStoredData(data);
  }
}

export function clearAllData(): void {
  wx.removeStorageSync(STORAGE_KEY);
}

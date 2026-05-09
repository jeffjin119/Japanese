import { Word } from '../../utils/types';
import { getWordsByLevel, n5Words } from '../../data/words';

interface StudyPageData {
  level: string;
  words: Word[];
  currentIndex: number;
  currentWord: Word | null;
  options: string[];
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  showResult: boolean;
  correctCount: number;
  wrongCount: number;
  isFinished: boolean;
  sessionStats: {
    total: number;
    correct: number;
    wrong: number;
  };
}

Page({
  data: {
    level: 'N5',
    words: [],
    currentIndex: 0,
    currentWord: null,
    options: [],
    selectedAnswer: null,
    isCorrect: null,
    showResult: false,
    correctCount: 0,
    wrongCount: 0,
    isFinished: false,
    sessionStats: {
      total: 0,
      correct: 0,
      wrong: 0
    }
  } as StudyPageData,

  onLoad(options: any) {
    const level = options.level || 'N5';
    this.setData({ level });
    this.initStudySession();
  },

  initStudySession() {
    const { level, n5Words } = this.data as any;
    const allWords = n5Words.filter((w: Word) => w.level === level);
    const shuffled = allWords.sort(() => Math.random() - 0.5);
    const studyWords = shuffled.slice(0, 10);
    
    const options = this.generateOptions(studyWords[0], allWords);
    
    this.setData({
      words: studyWords,
      currentIndex: 0,
      currentWord: studyWords[0],
      options,
      selectedAnswer: null,
      isCorrect: null,
      showResult: false,
      correctCount: 0,
      wrongCount: 0,
      isFinished: false,
      sessionStats: {
        total: studyWords.length,
        correct: 0,
        wrong: 0
      }
    });
  },

  generateOptions(correctWord: Word, allWords: Word[]): string[] {
    const options: string[] = [correctWord.meaning];
    const otherWords = allWords.filter((w: Word) => w.id !== correctWord.id);
    const shuffled = otherWords.sort(() => Math.random() - 0.5);
    
    for (let i = 0; i < 3 && i < shuffled.length; i++) {
      options.push(shuffled[i].meaning);
    }
    
    while (options.length < 4) {
      options.push('未知选项');
    }
    
    return options.sort(() => Math.random() - 0.5);
  },

  selectAnswer(e: any) {
    if (this.data.showResult) return;
    
    const answer = e.currentTarget.dataset.answer;
    const isCorrect = answer === this.data.currentWord?.meaning;
    
    this.setData({
      selectedAnswer: answer,
      isCorrect,
      showResult: true,
      correctCount: isCorrect ? this.data.correctCount + 1 : this.data.correctCount,
      wrongCount: isCorrect ? this.data.wrongCount : this.data.wrongCount + 1,
      sessionStats: {
        ...this.data.sessionStats,
        correct: isCorrect ? this.data.sessionStats.correct + 1 : this.data.sessionStats.correct,
        wrong: isCorrect ? this.data.sessionStats.wrong : this.data.sessionStats.wrong + 1
      }
    });
    
    if (this.data.currentWord) {
      this.saveWordRecord(this.data.currentWord.id, isCorrect);
    }
  },

  saveWordRecord(wordId: string, correct: boolean) {
    const { getWordRecord, updateWordRecord } = require('../../utils/study');
    updateWordRecord(wordId, correct);
    
    let userData = wx.getStorageSync('userData') || {};
    userData.totalWordsLearned = (userData.totalWordsLearned || 0) + 1;
    userData.todayWords = (userData.todayWords || 0) + 1;
    
    if (correct) {
      userData.todayCorrect = (userData.todayCorrect || 0) + 1;
      const totalCorrect = (userData.totalWordsLearned - 1) * (userData.correctRate || 0) + 1;
      userData.correctRate = totalCorrect / userData.totalWordsLearned;
    } else {
      const totalCorrect = (userData.totalWordsLearned - 1) * (userData.correctRate || 0);
      userData.correctRate = userData.totalWordsLearned > 0 ? totalCorrect / userData.totalWordsLearned : 0;
    }
    
    wx.setStorageSync('userData', userData);
  },

  nextQuestion() {
    const nextIndex = this.data.currentIndex + 1;
    
    if (nextIndex >= this.data.words.length) {
      this.setData({ isFinished: true });
      return;
    }
    
    const nextWord = this.data.words[nextIndex];
    const options = this.generateOptions(nextWord, this.data.words);
    
    this.setData({
      currentIndex: nextIndex,
      currentWord: nextWord,
      options,
      selectedAnswer: null,
      isCorrect: null,
      showResult: false
    });
  },

  finishStudy() {
    wx.navigateBack();
  },

  retryStudy() {
    this.initStudySession();
  },

  goToWrongQuestions() {
    wx.switchTab({
      url: '/pages/wrong-questions/wrong-questions'
    });
  }
});

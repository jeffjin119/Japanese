export interface User {
  openid: string;
  nickname: string;
  avatar: string;
  totalWordsLearned: number;
  correctRate: number;
  joinDate: string;
  lastStudyDate: string;
  streak: number;
  todayWords: number;
  todayCorrect: number;
}

export interface Word {
  id: string;
  word: string;
  reading: string;
  meaning: string;
  level: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  example?: string;
  exampleMeaning?: string;
}

export interface WordRecord {
  wordId: string;
  userId: string;
  memoryLevel: 0 | 1 | 2 | 3;
  correctCount: number;
  wrongCount: number;
  nextReviewDate: number;
  lastReviewDate: number;
  difficulty: number;
}

export interface WrongQuestion {
  wordId: string;
  userId: string;
  wrongCount: number;
  lastWrongDate: number;
  mastered: boolean;
}

export interface LevelInfo {
  id: 'N5' | 'N4' | 'N3' | 'N2' | 'N1';
  name: string;
  totalWords: number;
  description: string;
  color: string;
}

export interface StudySession {
  level: string;
  wordsStudied: number;
  correctCount: number;
  startTime: number;
  words: Word[];
  currentIndex: number;
}

export interface AppData {
  user: User | null;
  isLoggedIn: boolean;
  currentLevel: string;
  studySession: StudySession | null;
}

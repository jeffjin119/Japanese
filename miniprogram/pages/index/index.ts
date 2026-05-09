const app = getApp<IAppOption>();

Page({
  data: {
    user: null as any,
    isLoggedIn: false,
    todayWords: 0,
    todayCorrect: 0,
    todayRate: 0,
    wrongCount: 0,
    streak: 0,
    totalLearned: 0,
    correctRate: 0,
    levelProgress: [] as any[]
  },

  onLoad() {
    this.checkLogin();
  },

  onShow() {
    this.checkLogin();
  },

  checkLogin() {
    const hasLogin = wx.getStorageSync('hasLogin');
    if (hasLogin) {
      this.loadUserData();
    } else {
      this.doLogin();
    }
  },

  doLogin() {
    wx.login({
      success: (loginRes) => {
        if (loginRes.code) {
          const userInfo = wx.getStorageSync('userInfo') || {};
          const user = {
            openid: loginRes.code,
            nickname: userInfo.nickname || '日语学习者',
            avatar: userInfo.avatar || '/images/default-avatar.png',
            totalWordsLearned: 0,
            correctRate: 0,
            joinDate: new Date().toISOString(),
            lastStudyDate: new Date().toISOString().split('T')[0],
            streak: 1,
            todayWords: 0,
            todayCorrect: 0
          };
          wx.setStorageSync('hasLogin', true);
          wx.setStorageSync('userData', user);
          this.setData({ user, isLoggedIn: true });
          this.loadUserData();
        }
      }
    });
  },

  loadUserData() {
    const user = wx.getStorageSync('userData') || null;
    if (user) {
      const { getWrongQuestionsCount, getTodayStats, getLevelProgress, updateStreak } = require('../../utils/study');
      
      updateStreak();
      const updatedUser = wx.getStorageSync('userData');
      
      const todayStats = getTodayStats();
      const wrongCount = getWrongQuestionsCount();
      const levelProgress = [];
      
      const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
      levels.forEach((level: string) => {
        const progress = getLevelProgress(level);
        levelProgress.push({
          id: level,
          ...progress
        });
      });

      this.setData({
        user: updatedUser,
        isLoggedIn: true,
        todayWords: todayStats.words,
        todayCorrect: todayStats.correct,
        todayRate: todayStats.rate,
        wrongCount,
        streak: updatedUser.streak || 0,
        totalLearned: updatedUser.totalWordsLearned || 0,
        correctRate: Math.round((updatedUser.correctRate || 0) * 100),
        levelProgress
      });
    }
  },

  goToStudy(e: any) {
    const level = e.currentTarget.dataset.level || 'N5';
    wx.navigateTo({
      url: `/pages/study/study?level=${level}`
    });
  },

  goToLevels() {
    wx.switchTab({
      url: '/pages/levels/levels'
    });
  },

  goToWrongQuestions() {
    wx.switchTab({
      url: '/pages/wrong-questions/wrong-questions'
    });
  },

  goToProfile() {
    wx.switchTab({
      url: '/pages/profile/profile'
    });
  }
});

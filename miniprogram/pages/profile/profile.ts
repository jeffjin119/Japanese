Page({
  data: {
    user: null as any,
    totalWords: 0,
    correctRate: 0,
    streak: 0,
    joinDays: 0,
    todayWords: 0,
    todayCorrect: 0,
    levelStats: [] as any[]
  },

  onLoad() {
    this.loadUserData();
  },

  onShow() {
    this.loadUserData();
  },

  loadUserData() {
    const user = wx.getStorageSync('userData') || null;
    if (user) {
      const joinDate = new Date(user.joinDate);
      const today = new Date();
      const joinDays = Math.floor((today.getTime() - joinDate.getTime()) / (1000 * 60 * 60 * 24));

      const wordRecords = wx.getStorageSync('japanese_word_learning');
      let data: any = {};
      try {
        data = wordRecords ? JSON.parse(wordRecords) : {};
      } catch (e) {
        data = {};
      }

      const wordRecordsCount = Object.keys(data.wordRecords || {}).length;

      this.setData({
        user,
        totalWords: wordRecordsCount,
        correctRate: Math.round((user.correctRate || 0) * 100),
        streak: user.streak || 0,
        joinDays,
        todayWords: user.todayWords || 0,
        todayCorrect: user.todayCorrect || 0,
        levelStats: this.calculateLevelStats()
      });
    }
  },

  calculateLevelStats(): any[] {
    const levels = ['N5', 'N4', 'N3', 'N2', 'N1'];
    const wordRecords = wx.getStorageSync('japanese_word_learning');
    let records: any = {};
    try {
      records = wordRecords ? JSON.parse(wordRecords).wordRecords || {} : {};
    } catch (e) {
      records = {};
    }

    return levels.map(level => {
      const levelWords = Object.values(records).filter((r: any) => 
        r && r.wordId && r.wordId.startsWith(`n${level.slice(1).toLowerCase()}-`)
      );
      
      const learned = levelWords.length;
      const mastered = levelWords.filter((r: any) => r.memoryLevel >= 3).length;

      return {
        level,
        learned,
        mastered,
        total: level === 'N5' ? 100 : level === 'N4' ? 180 : level === 'N3' ? 300 : level === 'N2' ? 400 : 500
      };
    });
  },

  resetProgress() {
    wx.showModal({
      title: '确认重置',
      content: '确定要重置所有学习进度吗？此操作不可恢复！',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('japanese_word_learning');
          wx.removeStorageSync('userData');
          wx.removeStorageSync('hasLogin');
          wx.showToast({
            title: '已重置',
            icon: 'success'
          });
          setTimeout(() => {
            wx.reLaunch({
              url: '/pages/index/index'
            });
          }, 1500);
        }
      }
    });
  },

  goToAbout() {
    wx.showModal({
      title: '关于',
      content: '日语单词学习小程序 v1.0\n\n帮助你高效记忆日语单词',
      showCancel: false
    });
  }
});

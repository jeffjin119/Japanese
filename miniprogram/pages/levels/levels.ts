Page({
  data: {
    levels: [] as any[]
  },

  onLoad() {
    this.loadLevelData();
  },

  onShow() {
    this.loadLevelData();
  },

  loadLevelData() {
    const wordRecords = wx.getStorageSync('japanese_word_learning');
    let records: any = {};
    try {
      records = wordRecords ? JSON.parse(wordRecords).wordRecords || {} : {};
    } catch (e) {
      records = {};
    }

    const levelList = [
      { id: 'N5', name: 'N5级', description: '入门基础词汇', totalWords: 100, color: '#4facfe' },
      { id: 'N4', name: 'N4级', description: '初级进阶词汇', totalWords: 180, color: '#43e97b' },
      { id: 'N3', name: 'N3级', description: '中级词汇', totalWords: 300, color: '#fa709a' },
      { id: 'N2', name: 'N2级', description: '中高级词汇', totalWords: 400, color: '#f093fb' },
      { id: 'N1', name: 'N1级', description: '高级词汇', totalWords: 500, color: '#ff9a9e' }
    ];

    const levelsWithProgress = levelList.map(level => {
      let learned = 0;
      let mastered = 0;

      Object.values(records).forEach((record: any) => {
        if (record && record.wordId) {
          const prefix = `n${level.id.slice(1).toLowerCase()}-`;
          if (record.wordId.startsWith(prefix)) {
            learned++;
            if (record.memoryLevel >= 3) {
              mastered++;
            }
          }
        }
      });

      return {
        ...level,
        learned,
        mastered,
        progress: level.totalWords > 0 ? Math.round((learned / level.totalWords) * 100) : 0
      };
    });

    this.setData({ levels: levelsWithProgress });
  },

  selectLevel(e: any) {
    const level = e.currentTarget.dataset.level;
    const levelData = this.data.levels.find((l: any) => l.id === level);

    if (levelData && levelData.progress === 0) {
      wx.navigateTo({
        url: `/pages/study/study?level=${level}`
      });
    } else if (levelData) {
      wx.navigateTo({
        url: `/pages/study/study?level=${level}`
      });
    }
  }
});

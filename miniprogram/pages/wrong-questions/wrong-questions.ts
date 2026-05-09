Page({
  data: {
    wrongList: [] as any[],
    isReviewMode: false,
    currentReviewIndex: 0,
    currentWord: null as any,
    options: [] as string[],
    showResult: false,
    selectedAnswer: null as string | null,
    isCorrect: null as boolean | null,
    reviewStats: {
      total: 0,
      correct: 0,
      wrong: 0
    }
  },

  onLoad() {
    this.loadWrongQuestions();
  },

  onShow() {
    this.loadWrongQuestions();
  },

  loadWrongQuestions() {
    const wordRecords = wx.getStorageSync('japanese_word_learning');
    let data: any = {};
    try {
      data = wordRecords ? JSON.parse(wordRecords) : {};
    } catch (e) {
      data = {};
    }

    const wrongQuestions = data.wrongQuestions || {};
    const wrongList = Object.values(wrongQuestions)
      .filter((wq: any) => !wq.mastered)
      .map((wq: any) => {
        const wordData = this.getWordById(wq.wordId);
        return {
          ...wq,
          ...wordData
        };
      })
      .sort((a: any, b: any) => b.wrongCount - a.wrongCount);

    this.setData({ wrongList });
  },

  getWordById(wordId: string): any {
    const words = [
      { id: 'n5-001', word: '日', reading: 'ひ', meaning: '太阳，日子' },
      { id: 'n5-002', word: '月', reading: 'つき', meaning: '月亮' },
      { id: 'n5-003', word: '火', reading: 'ひ', meaning: '火' },
      { id: 'n5-004', word: '水', reading: 'みず', meaning: '水' },
      { id: 'n5-005', word: '木', reading: 'き', meaning: '树，木材' },
      { id: 'n5-006', word: '金', reading: 'かね', meaning: '金钱，铁' },
      { id: 'n5-007', word: '土', reading: 'つち', meaning: '土地，泥土' },
      { id: 'n5-008', word: '人', reading: 'ひと', meaning: '人' },
      { id: 'n5-009', word: '男', reading: 'おとこ', meaning: '男人' },
      { id: 'n5-010', word: '女', reading: 'おんな', meaning: '女人' }
    ];
    return words.find(w => w.id === wordId) || { word: '未知', reading: '-', meaning: '未知' };
  },

  startReview() {
    if (this.data.wrongList.length === 0) return;

    const wrongList = [...this.data.wrongList];
    const shuffled = wrongList.sort(() => Math.random() - 0.5);
    const currentWord = shuffled[0];
    const options = this.generateOptions(currentWord, wrongList);

    this.setData({
      isReviewMode: true,
      wrongList: shuffled,
      currentReviewIndex: 0,
      currentWord,
      options,
      showResult: false,
      selectedAnswer: null,
      isCorrect: null,
      reviewStats: {
        total: shuffled.length,
        correct: 0,
        wrong: 0
      }
    });
  },

  generateOptions(correctWord: any, allWords: any[]): string[] {
    const options = [correctWord.meaning];
    const otherWords = allWords.filter(w => w.wordId !== correctWord.wordId);
    const shuffled = otherWords.sort(() => Math.random() - 0.5);

    for (let i = 0; i < 3 && i < shuffled.length; i++) {
      options.push(shuffled[i].meaning);
    }

    while (options.length < 4) {
      options.push('其他选项');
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
      reviewStats: {
        ...this.data.reviewStats,
        correct: isCorrect ? this.data.reviewStats.correct + 1 : this.data.reviewStats.correct,
        wrong: isCorrect ? this.data.reviewStats.wrong : this.data.reviewStats.wrong + 1
      }
    });
  },

  nextQuestion() {
    const nextIndex = this.data.currentReviewIndex + 1;

    if (nextIndex >= this.data.wrongList.length) {
      wx.showModal({
        title: '复习完成',
        content: `本次复习正确率：${Math.round(this.data.reviewStats.correct / this.data.reviewStats.total * 100)}%`,
        showCancel: false,
        success: () => {
          this.setData({ isReviewMode: false });
          this.loadWrongQuestions();
        }
      });
      return;
    }

    const nextWord = this.data.wrongList[nextIndex];
    const options = this.generateOptions(nextWord, this.data.wrongList);

    this.setData({
      currentReviewIndex: nextIndex,
      currentWord: nextWord,
      options,
      showResult: false,
      selectedAnswer: null,
      isCorrect: null
    });
  },

  markMastered(e: any) {
    const wordId = e.currentTarget.dataset.wordid;
    const wordRecords = wx.getStorageSync('japanese_word_learning');
    let data: any = {};
    try {
      data = wordRecords ? JSON.parse(wordRecords) : {};
    } catch (err) {
      data = {};
    }

    if (data.wrongQuestions && data.wrongQuestions[wordId]) {
      data.wrongQuestions[wordId].mastered = true;
      wx.setStorageSync('japanese_word_learning', JSON.stringify(data));
      this.loadWrongQuestions();
      wx.showToast({
        title: '已标记掌握',
        icon: 'success'
      });
    }
  },

  goToStudy() {
    wx.switchTab({
      url: '/pages/index/index'
    });
  },

  exitReview() {
    this.setData({ isReviewMode: false });
  }
});

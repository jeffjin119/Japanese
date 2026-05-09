App<IAppOption>({
  globalData: {},
  onLaunch() {
    const user = wx.getStorageSync('hasLogin');
    if (!user) {
      console.log('First launch');
    }
  }
})

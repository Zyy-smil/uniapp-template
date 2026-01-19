import { defineStore } from 'pinia';
import { onMounted, reactive } from 'vue';

interface ButtonInfo {
   width: number;
   height: number;
   top: number;
   left: number;
   right: number;
   bottom: number;
}

const useSafeAreaInsetsStore = defineStore('safeAreaInsets', () => {
   const safeAreaInsetsInfo = reactive({
      statusBarHeight: 0,
      buttonInfo: <ButtonInfo>{},
      buttonHeight: 0,
      bottomSafeArea: 0,
      windowHeight: 0,
      version: ''
   });

   onMounted(() => {
      // 获取系统信息
      const app = uni.getSystemInfoSync();
      // #ifdef MP-WEIXIN
      // 获取胶囊按钮信息
      const buttonInfo = uni.getMenuButtonBoundingClientRect();
      // 获取状态栏高度
      safeAreaInsetsInfo.statusBarHeight = app.statusBarHeight || 0;
      // 获取胶囊按钮信息
      safeAreaInsetsInfo.buttonInfo = buttonInfo;
      // 获取胶囊按钮高度
      safeAreaInsetsInfo.buttonHeight = (buttonInfo.top - safeAreaInsetsInfo.statusBarHeight) * 2 + buttonInfo.height;
      // 获取底部安全区域
      safeAreaInsetsInfo.bottomSafeArea = app.safeAreaInsets?.bottom || 0;
      // #endif
      // 获取窗口高度
      safeAreaInsetsInfo.windowHeight = app.windowHeight || 0;

      // 获取版本号
      safeAreaInsetsInfo.version = uni.getAccountInfoSync().miniProgram.version;
   });

   return { safeAreaInsetsInfo };
});

export default useSafeAreaInsetsStore;

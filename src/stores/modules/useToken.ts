import { onShow } from '@dcloudio/uni-app';
import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

const useTokenStore = defineStore('token', () => {
   const mode = import.meta.env.MODE;

   // 响应式状态
   const token = ref<string>('');

   // 计算属性
   const isLogin = computed(() => {
      return token.value !== '';
   });

   // 获取token
   const get = (): string => {
      return token.value;
   };

   // 设置token
   const set = (newToken: string) => {
      token.value = newToken;
      uni.setStorageSync(`${mode}_token`, newToken);
   };

   // 移除token
   const remove = () => {
      token.value = '';
      uni.removeStorageSync(`${mode}_token`);
   };

   const init = () => {
      token.value = uni.getStorageSync(`${mode}_token`);
   };

   init();

   return {
      token,
      isLogin,
      set,
      get,
      remove
   };
});

export default useTokenStore;

import useUserInfoStore from '@/stores/modules/useUserInfo';
import useTokenStore from '@/stores/modules/useToken';

export const getCookie = (): string => {
   const tokenStore = useTokenStore();
   return tokenStore.get();
};

export const setCookie = (token: string) => {
   const tokenStore = useTokenStore();
   tokenStore.set(token);
};

export const removeCookie = () => {
   const tokenStore = useTokenStore();
   tokenStore.remove();
};

/**
 * 重置所有Pinia状态
 * 在用户登录或退出登录时调用此函数
 */
export const resetAllStores = () => {
   const userInfoStore = useUserInfoStore();
   const tokenStore = useTokenStore();

   userInfoStore.$reset();
   tokenStore.$reset();
};

export const logout = () => {
   // 清除token并跳转到登录页
   const tokenStore = useTokenStore();

   tokenStore.remove();

   // 重置所有状态
   resetAllStores();

   const pages = getCurrentPages();

   const currentPage = pages[pages.length - 1];

   uni.navigateTo({
      url: `/Packages/login/index?redirectPath=${currentPage.route}`
   });
};

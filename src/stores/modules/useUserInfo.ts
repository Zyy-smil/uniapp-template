import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { UserInfo } from '@/types/login';
import { getInfoApi } from '@/api/login';

const useUserInfoStore = defineStore('userInfo', () => {
   const userInfo = ref<UserInfo>({
      id: 0,
      nickname: '点击登录',
      portrait: '/static/images/common/avatar.svg',
      career_id: 0,
      desc: ''
   });

   const getUserInfo = async () => {
      const { data } = await getInfoApi();
      userInfo.value = data.account;
   };

   return {
      userInfo,
      getUserInfo
   };
});

export default useUserInfoStore;

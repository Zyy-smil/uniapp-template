import { loginRequest } from '@/utils/request';
import type { UserInfo } from '@/types/login';

// 获取用户信息
export const getInfoApi = () => loginRequest<{ account: UserInfo }, {}>('/users/get/info', 'GET', {});

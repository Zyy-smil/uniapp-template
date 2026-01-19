import type { CustomRequestOptions, Method, IResponse } from '@/types/request';
import { logout, getCookie, removeCookie } from './utils';
import { API_BASE_URLS, RequestUrlEnum } from './requestConfig';

function createRequest(type: RequestUrlEnum = RequestUrlEnum.BASE) {
   const baseUrl = API_BASE_URLS[type];

   return function request<T, D>(url: string, method: Method, params?: D, options?: Partial<CustomRequestOptions>) {
      const token = getCookie();

      return new Promise<IResponse<T>>((resolve, reject) => {
         uni.request({
            url: baseUrl + url,
            method,
            data: params as string | AnyObject | ArrayBuffer | undefined,
            header: {
               'BackServer-Token': token,
               'Content-Type': 'application/json',
               ...options?.header
            },
            ...options,
            success(res: UniApp.RequestSuccessCallbackResult) {
               const responseData = res.data as IResponse<T>;
               if (responseData.code === 401) {
                  removeCookie();
                  reject(responseData);
                  return;
               }
               if (responseData.code === 20001 || responseData.code === 20002 || responseData.code === 20000) {
                  removeCookie();
                  reject(responseData);
                  return;
               }
               if (responseData.code === 20007) {
                  uni.showToast({
                     title: responseData.message,
                     icon: 'none'
                  });
                  logout();
                  return;
               }
               if (responseData.code !== 200) {
                  reject({
                     errMsg: responseData,
                     url
                  });
                  return;
               }
               resolve({
                  code: responseData.code,
                  message: responseData.message,
                  data: responseData.data as T
               });
            },
            fail(err: UniApp.GeneralCallbackResult) {
               reject(err);
            }
         });
      });
   };
}

export const request = createRequest(RequestUrlEnum.BASE);

export const loginRequest = createRequest(RequestUrlEnum.LOGIN);

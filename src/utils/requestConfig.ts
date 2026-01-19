export enum RequestUrlEnum {
   BASE = '/base',
   LOGIN = '/login'
}
export const API_BASE_URLS = {
   [RequestUrlEnum.BASE]: import.meta.env.VITE_API_URL,
   [RequestUrlEnum.LOGIN]: import.meta.env.VITE_LOGIN_URL
};

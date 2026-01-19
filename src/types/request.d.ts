export interface IResponse<T> {
   code: number;
   message: string;
   data: T;
}

export type Method = 'OPTIONS' | 'GET' | 'HEAD' | 'POST' | 'PUT' | 'DELETE' | 'TRACE' | 'CONNECT';

interface IUniUploadFileOptions {
   file?: File;
   files?: UniApp.UploadFileOptionFiles[];
   filePath?: string;
   name?: string;
   formData?: any;
}

export type CustomRequestOptions = UniApp.RequestOptions & {
   query?: Record<string, any>;
} & IUniUploadFileOptions;

export type List<T> = {
   list: T;
};

export type Page<T> = {
   list: T;
   page_size: number;
   page_number: number;
   total_page: number;
   total: number;
};

export enum RequestUrlEnum {
   BASE = '/base',
   LOGIN = '/login'
}
export const API_BASE_URLS = {
   [RequestUrlEnum.BASE]: import.meta.env.VITE_API_URL,
   [RequestUrlEnum.LOGIN]: import.meta.env.VITE_LOGIN_URL
};

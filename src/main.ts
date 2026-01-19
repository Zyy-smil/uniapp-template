import { createSSRApp } from 'vue';
import App from './App.vue';
import * as Pinia from 'pinia';

import '@/styles/index.scss';

export function createApp() {
   const app = createSSRApp(App);

   // 创建 Pinia store
   const pinia = Pinia.createPinia();

   // 为 Pinia 添加 $reset 方法
   pinia.use(({ store }) => {
      const initialState = JSON.parse(JSON.stringify(store.$state));
      store.$reset = () => {
         store.$patch(initialState);
      };
   });

   // 使用 Pinia
   app.use(pinia);

   return {
      app,
      pinia
   };
}

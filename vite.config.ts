import { defineConfig, loadEnv } from 'vite';
import Uni from '@dcloudio/vite-plugin-uni';
import { fileURLToPath, URL } from 'node:url';
import path from 'node:path';
import process from 'node:process';
import { downloadCssPlugin } from './src/plugins/vite-plugin-download-css';

// https://vitejs.dev/config/
export default async ({ mode }: { mode: string }) => {
   const env = loadEnv(mode, path.resolve(process.cwd(), 'env'));

   const { VITE_APP_ID, VITE_HOME_PATH, VITE_AD_UNIT_ID } = env;

   return defineConfig({
      envDir: path.resolve(process.cwd(), 'env'),
      define: {
         __APP_ID__: JSON.stringify(VITE_APP_ID),
         __HOME_PATH__: JSON.stringify(VITE_HOME_PATH),
         __AD_UNIT_ID__: JSON.stringify(VITE_AD_UNIT_ID)
      },
      plugins: [
         downloadCssPlugin({
            url: ['https://at.alicdn.com/t/c/font_4877777_zrc145tvxek.css']
         }),
         Uni()
      ],
      resolve: {
         alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
         }
      }
   });
};

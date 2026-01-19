import path from 'path';
import fs from 'fs';
import https from 'https';
import type { ResolvedConfig, ViteDevServer } from 'vite';
import type { OutputOptions } from 'rollup';
import type { IncomingMessage } from 'http';

/**
 * 加载指定 URL 的 CSS 文件
 *
 * @param {Object} options 配置对象
 * @param {string[]} options.url 线上 CSS或 js文件的 URL 地址
 */
interface Options {
   url: string[];
}

export function downloadCssPlugin(options: Options) {
   let config: ResolvedConfig;
   const { url } = options;
   let outCssDir: string = 'css';

   return {
      name: 'vite-plugin-download-css',
      async configResolved(resolvedConfig: ResolvedConfig) {
         // 配置文件
         config = resolvedConfig;
      },

      async config() {
         console.log('🔨 开始生产构建...');
         let outputDir = path.join('src', 'static', outCssDir);
         for (const v of url) {
            if (getFileExtension(v) !== 'css' && getFileExtension(v) !== 'js') {
               throw new Error(`loadCssPlugin 只支持css和js 文件`);
            }
            let fileName = getFileName(v) + '';
            try {
               let cssContent = await fetchUrl(v);
               const modifiedCss: string = cssContent.replace(
                  /url\(['"]?(?:(?:https?):)?\/\/[^'"\)]+['"]?\)/gi,
                  (match: string) => {
                     const fontPath = match.match(/(?:https:)?\/\/[^'"?]+/)![0];
                     const fileName = fontPath.split('/').pop()!.split('?')[0];
                     return `url('./${fileName}')`;
                  }
               );
               ensureDir(outputDir);
               writeFile(path.join(outputDir, fileName), modifiedCss);
               const fontUrls = extractAndUpdateUrls(cssContent);
               await Promise.all(fontUrls.map((url) => downloadFile(url, outputDir)));
            } catch (e) {
               throw new Error(e as string);
            }
         }
      }
   };
}

function fetchUrl(url: string): Promise<string> {
   return new Promise((resolve, reject) => {
      https
         .get(url, (res: IncomingMessage) => {
            if (res.statusCode !== 200) {
               return reject(`请求失败，状态码: ${res.statusCode}`);
            }

            let data = '';
            res.setEncoding('utf-8');
            res.on('data', (chunk) => (data += chunk));
            res.on('end', () => resolve(data));
         })
         .on('error', reject);
   });
}

const ensureDir = (dir: string) => {
   if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
   }
};
const writeFile = (filePath: string, content: string | Buffer) => {
   const dir = path.dirname(filePath);
   ensureDir(dir);
   fs.writeFileSync(filePath, content);
};

async function downloadFile(url: string, outputDir: string): Promise<void> {
   const filename = url.split('/').pop() + '';
   const filePath = path.join(outputDir, filename.split('?')[0]);
   return new Promise<void>((resolve, reject) => {
      https
         .get(url, (response) => {
            if (response.statusCode !== 200) {
               return reject(`下载失败: ${response.statusCode}`);
            }

            const fileStream = fs.createWriteStream(filePath);
            response.pipe(fileStream);

            fileStream.on('finish', () => {
               fileStream.close();
               resolve();
            });

            fileStream.on('error', reject);
         })
         .on('error', reject);
   });
}

const extractAndUpdateUrls = (cssText: string) => {
   const regex: RegExp = /url\(\s*['"]?(.*?)['"]?\s*\)/g;
   const urls: string[] = [];
   let match;

   while ((match = regex.exec(cssText)) !== null) {
      let url = match[1];
      // 处理URL协议
      if (!url.startsWith('https://')) {
         if (url.startsWith('http://')) {
            // 替换http为https
            url = 'https://' + url.substring(7);
         } else if (url.startsWith('//')) {
            // 协议相对URL，添加https:
            url = 'https:' + url;
         } else {
            // 其他情况，添加https://（假设需要）
            url = 'https://' + url;
         }
      }
      urls.push(url);
   }
   return urls;
};
const getFileExtension = (filename: string) => {
   const parts = filename.split('.');
   return parts.length > 1 ? parts.pop() : '';
};

const getFileName = (filePath: String) => {
   const parts = filePath.split('/');
   return parts.pop();
};

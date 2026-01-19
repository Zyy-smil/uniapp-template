import type { CustomRequestTask, SSEClient, SSEClientOptions, SSEMessageEvent } from '@/types/sse';

/**
 * 自定义 SSE 客户端（支持 POST 和 body 传参，兼容小程序环境）
 * @param url - 请求地址
 * @param method - 请求方法
 * @param bodyData - 要发送的 body 参数
 * @param options - 配置选项
 * @returns 包含 close 方法的对象
 */
export function createSSEClient(
   url: string,
   method: 'POST' | 'GET',
   bodyData: Record<string, unknown>,
   options: SSEClientOptions = {}
): SSEClient {
   const { headers = {}, onMessage, onOpen, onError, retryInterval = 2000 }: SSEClientOptions = options;

   let aborted = false;
   let task: (UniApp.RequestTask & Partial<CustomRequestTask>) | null = null;
   let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
   let isReconnecting = false;

   const clearReconnectTimer = () => {
      if (reconnectTimer) {
         clearTimeout(reconnectTimer);
         reconnectTimer = null;
      }
   };

   const processEventData = (eventBuffer: string) => {
      const events = eventBuffer.split(/\r\r|\n\n|\r\n\r\n/);
      let remainingBuffer = events.pop() || '';

      for (const eventData of events) {
         if (!eventData.trim()) continue;

         const event: SSEMessageEvent = {
            data: '',
            type: 'message',
            id: null
         };

         for (const line of eventData.split(/\r\n|\n|\r/)) {
            const [key, ...values] = line.split(/:(.*)/);
            const value = values.join('').trimStart();

            switch (key.trim()) {
               case 'event':
                  event.type = value;
                  break;
               case 'data':
                  event.data += `${value}\n`;
                  break;
               case 'id':
                  event.id = value;
                  break;
            }
         }

         if (event.data.endsWith('\n')) {
            event.data = event.data.slice(0, -1);
         }

         onMessage?.(event);
      }

      return remainingBuffer;
   };

   // 连接SSE服务
   const connect = () => {
      if (aborted) return;

      let eventBuffer = '';

      task = uni.request({
         url,
         method,
         header: {
            'Content-Type': 'application/json',
            Accept: 'text/event-stream',
            ...headers
         },
         data: bodyData,
         responseType: 'text',
         enableChunked: true,
         success: (res) => {
            if (!aborted) {
               if (isReconnecting) {
                  // 重连成功
                  isReconnecting = false;
               }
               onOpen?.();
            }
         },
         fail: (err) => {
            if (!aborted) {
               // 重置重连状态，确保可以继续尝试下一次重连
               isReconnecting = false;
               attemptReconnect();
            }
         }
      });

      const customTask = task as unknown as CustomRequestTask;
      if (customTask.onChunkReceived) {
         customTask.onChunkReceived((res) => {
            if (aborted) return;

            try {
               // 使用 TextDecoder 稳妥地将二进制数据转换为文本
               const decoder = new TextDecoder('utf-8');
               const chunk = decoder.decode(new Uint8Array(res.data), { stream: true });
               eventBuffer += chunk;
               eventBuffer = processEventData(eventBuffer);
            } catch (error) {
               onError?.(error as Error);
            }
         });
      } else {
         // 在onOpen回调中通知连接已建立
         if (!aborted) {
            if (isReconnecting) {
               isReconnecting = false;
            }
            onOpen?.();
         }
      }
   };

   // 尝试重连
   const attemptReconnect = () => {
      if (aborted) {
         return;
      }

      // 防止重复触发重连
      if (isReconnecting) {
         return;
      }

      // 设置重连状态
      isReconnecting = true;

      clearReconnectTimer();
      reconnectTimer = setTimeout(() => {
         // 关闭之前的连接
         if (task) {
            task.abort();
            task = null;
         }

         try {
            // 建立新连接
            connect();
         } catch (error) {
            isReconnecting = false;
            setTimeout(() => {
               attemptReconnect();
            }, 1000);
         }
      }, retryInterval);
   };

   // 初始连接
   connect();

   return {
      close: () => {
         aborted = true;
         clearReconnectTimer();
         if (task) {
            task.abort();
            task = null;
         }
      }
   };
}

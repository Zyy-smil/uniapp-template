export interface SSEClientOptions {
   headers?: Record<string, string>;
   onMessage?: (event: SSEMessageEvent) => void;
   onOpen?: () => void;
   onError?: (error: Error) => void;
   // 自动重连相关选项
   retryInterval?: number; // 重试间隔时间(毫秒)，默认2000ms
}

export interface SSEMessageEvent {
   data: string;
   type: string;
   id: string | null;
}

export interface SSEClient {
   close: () => void;
}

export interface CustomRequestTask {
   onChunkReceived?: (callback: (res: { data: ArrayBuffer }) => void) => void;
   onClose?: (callback: () => void) => void;
}

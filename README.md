# quick-tools-applet

这是一个基于 **Vue 3** + **TypeScript** + **Vite** + **Uni-app** 构建的小程序/APP 项目模板。它集成了常用的配置和插件，旨在提供一个快速开发的起点。

## 🚀 技术栈

- **框架**: [Vue 3](https://v3.vuejs.org/)
- **平台**: [Uni-app](https://uniapp.dcloud.net.cn/) (跨平台小程序、H5、App)
- **构建工具**: [Vite 5](https://vitejs.dev/)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **状态管理**: [Pinia](https://pinia.vuejs.org/)
- **样式**: [Sass/SCSS](https://sass-lang.com/)
- **国际化**: [Vue I18n](https://vue-i18n.intlify.dev/)
- **代码规范**: Prettier, Husky, lint-staged

## 🛠️ 开始使用

### 环境要求
- **Node.js**: >= 18

### 安装依赖
```bash
npm install
```

### 运行开发环境
- **微信小程序**:
  ```bash
  npm run dev:mp-weixin:development
  ```
- **H5**:
  ```bash
  npm run dev:h5
  ```
- **其他平台**:
  参考 `package.json` 中的 `scripts` 脚本。

### 项目打包
- **微信小程序 (生产环境)**:
  ```bash
  npm run build:mp-weixin:production
  ```
- **H5**:
  ```bash
  npm run build:h5
  ```

## 📁 项目结构

```text
├── env/                # 环境变量配置
├── src/
│   ├── api/            # 接口请求定义
│   ├── components/     # 公共组件
│   ├── pages/          # 页面文件
│   ├── plugins/        # Vite 插件或应用插件
│   ├── static/         # 静态资源
│   ├── stores/         # Pinia 状态管理
│   ├── styles/         # 全局样式
│   ├── types/          # TypeScript 类型定义
│   ├── utils/          # 工具函数
│   ├── App.vue         # 项目主组件
│   ├── main.ts         # 入口文件
│   └── pages.json      # 页面路由配置
├── vite.config.ts      # Vite 配置文件
└── tsconfig.json       # TypeScript 配置文件
```

## ⚙️ 配置说明

- **环境变量**: 项目在 `env/` 目录下管理不同环境的变量（如 `VITE_APP_ID` 等）。
- **自定义插件**: `src/plugins/` 包含了一些自定义功能，例如 CSS 自动下载插件。
- **请求封装**: `src/utils/request.ts` 封装了统一的请求拦截器，支持 `SSE` (Server-Sent Events) 请求。

## 🤝 贡献规范

项目集成了 `Husky` 和 `lint-staged`，在提交代码时会自动进行格式化检查，请确保代码符合 Prettier 规范。

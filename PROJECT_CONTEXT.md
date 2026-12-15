# 微橙观察簿 (VV Orange Book) - 项目核心备忘录

> 最后更新：2026-12-15

## 1. 网站定位与基本信息
- **站点名称**：微橙观察簿 / VV Orange Book
- **域名**：`vvorange.com` / `www.vvorange.com`
- **Slogan**：一个从小处观察的记事本（把小事看大）
- **内容定位**：数字花园模式（方案 C），混编更新：文章 · 摄影 · 手工 · 游戏；兼顾零售洞察 · GEO优化。
- **关联公众号**：宏观察微观说
- **联系邮箱**：`vvorange@126.com`
- **主色调**：背景暖白 `#fffaf5`，主橙色 `#e67e22`，辅色边框 `#f0e6d2`

## 2. 技术栈与托管架构
- **框架**：Astro（当前本地终端显示 v7.4.14）+ Markdown 内容集合
- **本地路径**：`C:\Users\90038\orangebook`
- **开发工具**：Windows + VS Code（已装 Astro 官方插件）
- **代码仓库**：`https://github.com/99zd75hj5s-tech/orangebook.git`（分支 `main`）
  - GitHub 用户名：`99zd75hj5s-tech`
  - Git 全局邮箱：`99zd75hj5s@privaterelay.appleid.com`
- **托管平台**：Cloudflare Pages
  - Project name：`orangebook`
  - 默认预览地址：`https://orangebook-8a2.pages.dev`
  - 构建设置：Framework preset = `Astro`，Build command = `npm run build`，Output directory = `dist`
- **域名 DNS**：已从阿里云迁移 NS 到 Cloudflare
  - `kareem.ns.cloudflare.com`
  - `stevie.ns.cloudflare.com`
  - 阿里云 DNSSEC 已确认为关闭；Cloudflare 已验证为 Active。
- **自动化部署**：本地 `git push` 到 `main` 后，Cloudflare Pages 会自动重新构建上线。

## 3. 目录与代码结构
```text
orangebook/
├── public/
│   └── logo.png               # 横向 V+橙子 Logo（后续可加 favicon.png、二维码、文章图片）
├── src/
│   ├── content/
│   │   ├── craft/             # 手工（文件夹已建，待配 schema）
│   │   ├── gaming/            # 游戏（文件夹已建，待配 schema）
│   │   ├── photography/       # 摄影（文件夹已建，待配 schema）
│   │   └── writing/           # 文章 Markdown
│   │       ├── 01-hello-world.md
│   │       ├── 02-sweet.md
│   │       └── 03-data-silos.md
│   ├── content.config.ts      # 内容集合配置（在 src 根下）
│   ├── layouts/
│   │   └── Layout.astro       # 全局公共布局：导航栏 + slot 容器
│   └── pages/
│       ├── index.astro        # 首页：Hero + 最新 6 条动态卡片 + 页脚
│       ├── writing.astro      # 文章列表页
│       ├── writing/[slug].astro # 文章详情页
│       ├── photography.astro  # 摄影占位页
│       ├── craft.astro        # 手工占位页
│       └── gaming.astro       # 游戏占位页
└── PROJECT_CONTEXT.md         # 本备忘录
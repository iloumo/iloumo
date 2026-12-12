# 🛡️ 0 号基地 · BaseZero

> **“别只做虚拟世界的玩家，来做现实世界的创造者。”**  
> *"Don't just play in the virtual world — build and explore the real one."*

欢迎来到 **0 号基地（BaseZero）** 的源代码仓库！  
这里是我的个人网站仓库（未来绑定域名 [`iloumo.com`](https://iloumo.com)）：我是一名小学五年级的**现实探索者**，热爱**军事策略、棋盘对决、动手创造、户外运动**，也喜欢用英语讲古老的**西方神话与冒险故事**。

---

## 🧭 基地四大核心板块

| 板块名称 | 板块代号 | 收录内容范围 | 表达力训练重点 |
| :--- | :--- | :--- | :--- |
| **🧪 现实实验室** | `Real Lab` | 动手小发明、科学小实验、体能挑战与AI工具制作 | **逻辑顺序：** 起因 → 困难 → 怎么解决 |
| **🎮 创造与棋局** | `Maker & Chess` | 自制小游戏 / Demo、棋类精彩残局复盘、规则设计 | **规则与说理：** 用最简短的话讲透关键一步 |
| **⚔️ 战术与神话** | `Tactics & Lore` | 军事装备冷知识、经典战役、双语西方神话与冒险故事 | **提炼与双语：** 用英语金句带动中文精准表达 |
| **🏃 行动召集令** | `Step Out` | 无屏幕户外任务卡、城市探索、同龄人真实行动挑战 | **号召力：** 写出让人立刻想出门行动的任务书 |

---

## 🛠️ 技术栈

- **框架：** Next.js (App Router, TypeScript) — 静态导出开箱即用，未来可无缝扩展 AI 对话与全栈互动
- **样式：** Tailwind CSS v4（Poki 风格全格拼图网格 Bento Grid + 深空战术灰 `#0F172A` / 信号橙 `#FF6B00` / 雷达青 `#00E5FF`）
- **内容管理：** Markdown + YAML Frontmatter（存放在 `content/cards/`）
- **图标：** `lucide-react` + 原生无障碍 `<dialog>` 弹窗

---

## 🚀 本地运行与构建

```bash
# 1. 安装依赖
npm install

# 2. 启动本地开发服务器 (http://localhost:3000)
npm run dev

# 3. 类型检查、代码检查与静态构建 (输出至 out/)
npx tsc --noEmit
npm run lint
npm run build
```

---

## ✍️ 如何用 10 分钟新增一张卡片

1. 打开 [`docs/templates.md`](docs/templates.md)，按板块挑选对应模板（模板 A / B / C / D）。
2. 在 `content/cards/` 下新建一个 `.md` 文件（例如 `09-paper-glider-test.md`）。
3. 填入中英双语标题、1 句话钩子和 3 段精华总结（控制在 100～180 字）。
4. 保存并提交到 GitHub，部署平台会自动更新上线！

---

## 🌐 部署与域名绑定 (`iloumo.com`)

本项目已在 [next.config.ts](next.config.ts) 启用 `output: "export"`（静态构建产物在 `out/` 目录），并配置了 [cloudflare.config.ts](cloudflare.config.ts) 使用 **Cloudflare Workers Static Assets** 托管 `iloumo.com` 与 `www.iloumo.com`：

- **方案 A · 本地一键发布：**
  ```bash
  npx cf auth login   # 首次登录 Cloudflare 账号（已登录可跳过）
  npm run deploy      # 自动执行 npm run build && cf deploy ./out
  ```
- **方案 B · Git `push` 自动发布：**
  - **GitHub Actions（推荐，已内置 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)）：** 在 GitHub 仓库 `Settings → Secrets and variables → Actions` 添加 `CLOUDFLARE_API_TOKEN`（含 Workers Scripts Edit / Workers Routes Edit / Zone DNS Edit 权限），以后每次推送 `main` 即自动构建、预检并部署上线。
  - **或使用 Cloudflare Workers Builds：** 在 Cloudflare Dashboard → Workers & Pages → `iloumo` → Settings → Build 连接仓库 `iloumo/iloumo`（构建命令 `npm run build`，部署命令 `npx cf deploy ./out`）。

---

📄 完整策划方案见 [`docs/plan.md`](docs/plan.md)。

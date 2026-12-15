# anycon.ai 网站 — 给 coding agent 的工作约定

这是 Anycon 的官网仓库，只放静态站：首页、博客、用户文档（anycon.ai/docs）、法律页。产品代码、设计文档（架构、协议、规格）和公共 hub 的实现都在 [anycon-ai/anycon](https://github.com/anycon-ai/anycon)。这里的用户文档讲怎么装、怎么连、怎么用，不复制那边的规格，讲到细节就链接过去。

## 不可违反

- 安全 / 隐私相关的文字要和主仓库一致、精确（主仓库 ADR-32）：说「hub 只看到元数据」「Web UI 的代码由 hub 下发」，不写「hub 永远看不到内容」。改隐私相关文案前先对照主仓库 `README.md` 的 Privacy model 一节。
- 不写竞品名字。
- 产物是纯静态文件：不引入需要服务端运行时的功能。默认零客户端 JS，需要交互再加（目前有两处：首页演示的播放器、文档代码块的复制按钮）。
- 部署配置（域名、反代、证书、密钥）不进这个仓库。

## 命令

`bun install` · `bun run dev` · `bun run check` · `bun run build`

## 结构

- `src/pages/index.astro` 英文首页（默认语言）、`src/pages/zh/index.astro` 中文首页。两页只传 `lang`，内容在组件里按 `lang` 取文案。
- `src/i18n/` 文案字典，en 和 zh 的 key 必须一致（`Dict` 类型保证）。
- `src/pages/claude-code.astro`、`codex.astro`、`antigravity.astro`（`zh/` 下同名）是按 agent 的落地页，内容在 `AgentPage.astro`、文案在字典的 `agents` 下；`agents.astro` 是支持的 agent 总页（`AgentsIndex.astro`、字典的 `agentList`）。说法以主仓库 README、CHANGELOG 和 `docs/spec/daemon.md` 为准；每页的前几条卖点和问答写只属于这个 agent 的内容，不要做只换名字的近似页。只走通用 ACP 的 agent 先放在总页里，不单独建页。页面截图在 `public/shots/`，从主仓库 `docs/assets/readme/` 复制，那边换图这边跟着换。
- `public/og-en.jpg`、`og-zh.jpg` 是分享卡片图（1200 × 630），由首屏标题排成；首屏标题改了用 `bun scripts/og.ts` 重做（需要 Playwright Chromium）。
- `src/blog/{en,zh}/<slug>.md` 博客。两种语言的 slug、类型、order 和草稿状态要一致；图片在 `public/blog/<slug>/`，正文图下一行用斜体写图注。列表中教程在前，同类按日期倒序。系列按 order 排列。独立教程用 `kind: guide`，不填 order，封面用于列表和分享，首图写在正文里。两种语言各有 blog 路由和 rss.xml，公共组件是 Blog、PostList。用 `BLOG_DRAFTS=1 bun run build` 预览草稿；首页文章链接、导航和 RSS 只取已发布文章。
- `src/docs/` 用户文档：`en/`、`zh/` 下每页一个 Markdown，侧栏顺序在 `nav.ts`，两种语言缺页构建就失败。写法见 `src/docs/README.md`；事实以主仓库的代码和规格为准，产品改了要跟着改。页面由 `src/pages/docs/[...slug].astro` 和 `src/components/DocPage.astro` 渲染。
- `src/styles/global.css` 颜色 token 沿用主仓库 `web/src/index.css`，暗色跟随系统。
- `src/styles/stage.css` 首页动画用的深色舞台（四张大图和六张卡片（`viz/Remote.astro`、`viz/Work.astro`、`viz/Detail.astro`）、端到端加密一节）和终端样式的命令块：固定深色、不跟随系统，颜色取自 logo 的渐变，只在 `.stage` / `.stage-screen` / `.term` 里生效。这是上一条的有意例外，不要改成跟随系统。动画是纯 CSS / SVG，组件在 `src/components/viz/`；加密一节的技术细节以主仓库 `docs/protocol.md` 为准。
- `src/components/demo/` 首屏的产品演示：照着 Web UI 画的界面（Twin / 流程 / 审批 / 改动 / 命令行五个场景），按脚本播放。界面固定是暗色：`Demo.astro` 给画面挂 `.ui-dark`（`global.css` 里暗色的那套 token，和系统暗色时整页用的是同一份），不跟随系统，也不是 stage.css 的深色舞台；上面的标签在界面外面，跟着页面走。时间线在构建时由 `timeline.ts` 算好写进 `data-*`，`player.ts` 只负责播放和切标签；没有 JS 或减少动效时显示每个场景的终态。界面文案照抄 Web UI 的中英文案（agent 给的文字在 Web UI 里不翻译，这里也不翻译），分支名、CLI 输出格式、「让 agent 提交」发的消息都要和主仓库对得上，主仓库改了这边跟着改。
- 客户端脚本只有两个：演示的 `player.ts` 和文档页的复制按钮（`DocPage.astro`）。线上 nginx 的 CSP 是 `script-src 'self'`（配置在 infra 仓库），所以脚本必须是 `/_astro/` 下的外部文件：`astro.config.mjs` 里 `assetsInlineLimit: 0` 不让 Astro 内联，不要写 `is:inline` 的脚本，也不要引别的来源的脚本。脚本被拦时页面不报错，只是演示停在终态、标签点不动。
- `public/` 的 logo、图标从主仓库 `web/public/` 复制，改 logo 要两边同步。
- `public/press/` 的截图是从主仓库 `docs/assets/readme/{en,zh}/` 复制来的，README 截图更新后要重新复制。`public/press/{en,zh}/explainer.mp4` 和 `explainer-poster.jpg` 是讲解视频和它的封面，由营销仓库的 Remotion 工程渲染（合成 `ep01-en-neutral`、`ep01-zh-neutral`；封面取第 1 镜结尾的标题卡，缩到约 960px 宽的 JPEG）。必须用这个不点名的版本：社交平台用的 `ep01-en` / `ep01-zh` 第 2 镜写了竞品名字，不能放到官网。

## 风格

- 首页和博客每块只讲一件事，先给结果再给做法；限制和代价写在文档里，首页不重复。
- TS 严格模式，无 `any`。
- 注释用中文，标识符用英文。面向用户的文案走 i18n，不写死在组件里。
- 提交信息用 conventional commits。改动走 PR 合到 `main`。

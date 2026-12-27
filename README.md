# anycon.ai

The website for [Anycon](https://github.com/anycon-ai/anycon): homepage, the user docs at [anycon.ai/docs](https://anycon.ai/docs), and the public hub at [hub.anycon.ai](https://hub.anycon.ai) with its terms and privacy policy.

The docs live in `src/docs/` (`en/` and `zh/`, one Markdown file per page; the sidebar order is in `src/docs/nav.ts`). See [`src/docs/README.md`](src/docs/README.md) for how they are written. Design docs for developers (architecture, protocol, specs) stay in the main repository.

Static site built with [Astro](https://astro.build) and Tailwind. English is the default language (`/`), Chinese is served under `/zh/`.

```bash
bun install
bun run dev      # http://localhost:4321
bun run check    # type-check .astro / .ts
bun run build    # static output in dist/
```

CI builds `dist/` on every push and PR. Deployment of the artifact to anycon.ai is handled outside this repository.

Licensed under Apache-2.0, same as Anycon.

## 更新产品截图

在网站仓库里运行 `bun scripts/sync-screenshots.ts /path/to/anycon`，从指定的产品工作树同步中英文媒体资料、agent 落地页和入门教程的截图与审批动图。加上 `--check` 可以只检查差异。同步前先确认配图对应的 Web UI 版本。产品 README 的截图有时早于发布版本。此时可把新拍的图放入临时目录的 `docs/assets/readme/{en,zh}/`，把临时目录作为脚本参数。先更新网站演示，再用产品仓库的 `e2e/screenshots/showcase.ts` 对本地构建取图，最后同步回网站。

0.6.7 的会话、改动、预览、待处理、手机画面和审批动图来自对应版本的 Web UI 和测试适配器回放的示例会话。`picker.webp` 并排展示电脑上分别选中 Claude Code、Codex 时的选择器。`picker-phone.webp` 展示手机上的选择器和会话选项。额度来自测试数据。同步目录缺少任一选择器截图时保留对应的现有版本。切勿用真实账号的用量或私人项目截图。

运行 `bun scripts/og.ts` 重新生成中英文分享卡。脚本使用 `src/i18n/` 中的分享文案和首页演示的 Codex 图标。两张图分别对应 `/` 和 `/zh/`，底部为移动端标题浮层留空。修改后同时检查 `src/i18n/index.ts` 中 `shareImagePath` 的图片版本参数和文章专属配图。

博客中的界面示意图由 [scripts/blog](scripts/blog/README.md) 生成。讲解视频来自营销仓库的中英文 neutral 版本，独立更新。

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

在网站仓库里运行 `bun scripts/sync-screenshots.ts /path/to/anycon`，从指定的产品工作树同步中英文媒体资料、agent 落地页和入门教程的截图与审批动图。加上 `--check` 可以只检查差异。先更新网站演示，再用产品仓库的 `e2e/screenshots/showcase.ts` 对本地构建取图，最后同步回网站。

运行 `bun scripts/og.ts` 重新生成中英文分享卡。脚本使用 `public/shots/` 中的改动页截图，需在同步后执行。两张图分别对应 `/` 和 `/zh/`，底部为移动端标题浮层留空。修改后同时检查 `src/i18n/index.ts` 中 `shareImagePath` 的图片版本参数和文章专属配图。

博客中的界面示意图由 [scripts/blog](scripts/blog/README.md) 生成。讲解视频来自营销仓库的中英文 neutral 版本，独立更新。

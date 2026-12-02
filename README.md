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

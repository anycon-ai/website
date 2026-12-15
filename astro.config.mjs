// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://anycon.ai',
  output: 'static',
  // 和线上 nginx 一致：页面地址都以 / 结尾（页面构建成 <slug>/index.html，不带 / 的地址线上会 301）。
  // dev 下漏了 / 的链接直接 404，不会等到上线才变成重定向
  trailingSlash: 'always',
  // 代码块不做高亮，和首页的 Code 组件一致；样式在 DocPage 里
  markdown: { syntaxHighlight: false },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [sitemap({ filter: (page) => !/\/404\/?$/.test(page), i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN' } } })],
  vite: {
    // 本站没有路径别名，避免嵌套 worktree 从外层仓库解析 tsconfig。
    resolve: { tsconfigPaths: false },
    plugins: [tailwindcss()],
    // 脚本一律打成 /_astro/ 下的外部文件，不内联进 HTML：线上的 CSP 是 script-src 'self'，内联的脚本会被拦掉
    //（Astro 缺省把小于 4 KB 的脚本内联，文档页的复制按钮就是这样）。
    build: { assetsInlineLimit: 0 },
  },
})

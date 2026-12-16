// @ts-check
import { existsSync, readdirSync, readFileSync, rmSync } from 'node:fs'
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// public 下的图片由 Astro 原样复制。只保留本次构建有文章页的图片目录。
const drafts = new Set()
/** @type {import('astro').AstroIntegration} */
const blogAssets = {
  name: 'blog-assets',
  hooks: {
    'astro:build:done': ({ dir }) => {
      drafts.clear()
      for (const file of readdirSync('src/blog/en')) {
        if (!/^[a-z0-9-]+\.md$/.test(file)) continue
        const slug = file.slice(0, -3)
        const folder = new URL(`blog/${slug}/`, dir)
        const page = new URL('index.html', folder)
        if (!existsSync(page)) {
          rmSync(folder, { recursive: true, force: true })
        } else if (process.env.BLOG_DRAFTS === '1' && readFileSync(page, 'utf8').includes('<article data-draft')) {
          drafts.add(slug)
        }
      }
    },
  },
}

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
  integrations: [blogAssets, sitemap({
    filter: (page) => !/\/404\/?$/.test(page) && !drafts.has(new URL(page).pathname.match(/\/blog\/([^/]+)\/$/)?.[1]),
    i18n: { defaultLocale: 'en', locales: { en: 'en', zh: 'zh-CN' } } })],
  vite: {
    // 指定本站配置，避免嵌套 worktree 从外层仓库解析 tsconfig。
    tsconfig: './tsconfig.json',
    plugins: [tailwindcss()],
    // 脚本一律打成 /_astro/ 下的外部文件，不内联进 HTML：线上的 CSP 是 script-src 'self'，内联的脚本会被拦掉
    //（Astro 缺省把小于 4 KB 的脚本内联，文档页的复制按钮就是这样）。
    build: { assetsInlineLimit: 0 },
  },
})

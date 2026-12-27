// 文案字典。en 是真源，Dict 类型由它推导，zh 必须给出同样的 key。
import { en } from './en'
import { zh } from './zh'

export type Lang = 'en' | 'zh'

// 把 en 的字面量类型放宽成 string / string[]，让 zh 能填不同的值。
type Widen<T> = T extends string
  ? string
  : T extends null
    ? null
    : T extends readonly (infer U)[]
      ? readonly Widen<U>[]
      : T extends object
        ? { [K in keyof T]: Widen<T[K]> }
        : T
export type Dict = Widen<typeof en>

export const dicts: Record<Lang, Dict> = { en, zh }

export const shareImagePath = (lang: Lang) => `/og-${lang}.jpg?v=multi-agent-inbox`

export const links = {
  hub: 'https://hub.anycon.ai',
  repo: 'https://github.com/anycon-ai/anycon',
  // 本站文档源文件的编辑地址，用于「在 GitHub 上编辑这一页」
  docsEdit: 'https://github.com/anycon-ai/website/edit/main/src/docs',
  roadmap: 'https://github.com/anycon-ai/anycon/blob/main/docs/roadmap.md',
  security: 'https://github.com/anycon-ai/anycon/blob/main/SECURITY.md',
  releases: 'https://github.com/anycon-ai/anycon/releases',
  changelog: 'https://github.com/anycon-ai/anycon/blob/main/CHANGELOG.md',
  issues: 'https://github.com/anycon-ai/anycon/issues',
  privacyFull: 'https://github.com/anycon-ai/anycon/blob/main/docs/privacy.md',
  architectureThreat: 'https://github.com/anycon-ai/anycon/blob/main/docs/architecture.md#56-威胁模型',
  privacyFullZh: 'https://github.com/anycon-ai/anycon/blob/main/docs/privacy.zh-CN.md',
} as const

// 站内页面的路径：英文不带语言前缀，中文在 /zh/ 下。
// 文档页写成 'docs'（文档首页）或 'docs/<slug>'，路径就是它本身。
// 路径一律以 / 结尾：页面构建成 <slug>/index.html，线上不带 / 的地址会 301 过去，
// 链接和 hreflang 指向会重定向的地址，搜索引擎就把它们记成「网页会自动重定向」。
type FixedPage = 'home' | 'websitePrivacy' | 'privacy' | 'terms' | 'press' | 'notFound' | 'claudeCode' | 'codex' | 'antigravity' | 'agents'
type BlogPage = 'blog' | `blog/${string}`
type DocsPage = 'docs' | `docs/${string}`
export type Page = FixedPage | DocsPage | BlogPage
const slugs: Record<Exclude<FixedPage, 'home'>, string> = {
  privacy: 'privacy',
  websitePrivacy: 'website-privacy',
  terms: 'terms',
  press: 'press',
  notFound: '404',
  claudeCode: 'claude-code',
  codex: 'codex',
  antigravity: 'antigravity',
  agents: 'agents',
}
export function isDocsPage(page: Page): page is DocsPage {
  return page === 'docs' || page.startsWith('docs/')
}
export function isBlogPage(page: Page): page is BlogPage {
  return page === 'blog' || page.startsWith('blog/')
}
export function pagePath(lang: Lang, page: Page): string {
  const prefix = lang === 'en' ? '/' : '/zh/'
  if (page === 'home') return prefix
  if (isDocsPage(page) || isBlogPage(page)) return `${prefix}${page}/`
  return `${prefix}${slugs[page]}/`
}

// 文档页的 Page：slug 'index' 是文档首页
export function docPage(slug: string): Page {
  return slug === 'index' ? 'docs' : `docs/${slug}`
}

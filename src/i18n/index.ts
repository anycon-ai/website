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

export const links = {
  hub: 'https://hub.anycon.ai',
  repo: 'https://github.com/anycon-ai/anycon',
  deploy: 'https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md',
  roadmap: 'https://github.com/anycon-ai/anycon/blob/main/docs/roadmap.md',
  security: 'https://github.com/anycon-ai/anycon/blob/main/SECURITY.md',
  releases: 'https://github.com/anycon-ai/anycon/releases',
  changelog: 'https://github.com/anycon-ai/anycon/blob/main/CHANGELOG.md',
  quickstart: 'https://github.com/anycon-ai/anycon#quick-start',
} as const

// 文档入口：主仓库 README 里的文档一节。设计文档目前只有中文，英文 README 那一节自己写明了这一点，
// 所以英文访客先落到英文的说明上，而不是直接撞上中文文档。
export function docsLink(lang: Lang): string {
  return lang === 'en'
    ? 'https://github.com/anycon-ai/anycon#documentation'
    : `https://github.com/anycon-ai/anycon/blob/main/README.zh-CN.md#${encodeURIComponent('文档')}`
}

// 站内页面的路径：英文不带语言前缀，中文在 /zh/ 下。
export type Page = 'home' | 'privacy' | 'terms' | 'notFound' | 'claudeCode' | 'codex' | 'antigravity' | 'agents'
const slugs: Record<Exclude<Page, 'home'>, string> = {
  privacy: 'privacy',
  terms: 'terms',
  notFound: '404',
  claudeCode: 'claude-code',
  codex: 'codex',
  antigravity: 'antigravity',
  agents: 'agents',
}
export function pagePath(lang: Lang, page: Page): string {
  const prefix = lang === 'en' ? '/' : '/zh/'
  if (page === 'home') return prefix
  return `${prefix}${slugs[page]}`
}

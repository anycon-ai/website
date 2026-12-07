// 读文档集合，并在构建时核对侧栏和文件一一对应。
import { getCollection, type CollectionEntry } from 'astro:content'
import type { Lang } from '../i18n'
import { docOrder, type DocSlug } from './nav'

export type DocEntry = CollectionEntry<'docs'>

const langs: readonly Lang[] = ['en', 'zh']

// 某种语言的全部文档，按 slug 索引。缺文件、多文件（侧栏里没有的）都直接让构建失败，
// 免得两种语言的目录悄悄对不上。
export async function docsByLang(lang: Lang): Promise<Map<DocSlug, DocEntry>> {
  const all = await getCollection('docs')
  for (const l of langs) {
    const slugs = new Set(all.filter((e) => e.id.startsWith(`${l}/`)).map((e) => e.id.slice(l.length + 1)))
    const missing = docOrder.filter((s) => !slugs.has(s))
    const extra = [...slugs].filter((s) => !(docOrder as readonly string[]).includes(s))
    if (missing.length > 0) throw new Error(`docs: src/docs/${l}/ is missing ${missing.join(', ')}`)
    if (extra.length > 0) throw new Error(`docs: src/docs/${l}/ has pages not in src/docs/nav.ts: ${extra.join(', ')}`)
  }
  for (const e of all) {
    const bad = slashlessLinks(e.body ?? '')
    if (bad.length > 0) throw new Error(`docs: src/docs/${e.id}.md links to ${bad.join(', ')}; end site paths with / (e.g. /docs/install/)`)
  }
  const map = new Map<DocSlug, DocEntry>()
  for (const slug of docOrder) {
    const entry = all.find((e) => e.id === `${lang}/${slug}`)
    if (entry) map.set(slug, entry)
  }
  return map
}

// 站内链接要以 / 结尾：页面构建成 <slug>/index.html，线上不带 / 的地址会 301 过去，
// 搜索引擎会把这些链接记成「网页会自动重定向」。最后一段带扩展名的（文件）不算。
function slashlessLinks(body: string): string[] {
  const out: string[] = []
  for (const m of body.matchAll(/\]\((\/[^)\s?#]*)[^)\s]*\)/g)) {
    const path = m[1] ?? ''
    if (!path.endsWith('/') && !path.slice(path.lastIndexOf('/') + 1).includes('.')) out.push(path)
  }
  return out
}

// [...slug] 路由的参数：文档首页没有 slug
export function docStaticPaths(): { params: { slug: string | undefined } }[] {
  return docOrder.map((slug) => ({ params: { slug: slug === 'index' ? undefined : slug } }))
}

export function toDocSlug(param: string | undefined): DocSlug {
  const slug = param ?? 'index'
  const found = docOrder.find((s) => s === slug)
  if (!found) throw new Error(`docs: unknown slug ${slug}`)
  return found
}

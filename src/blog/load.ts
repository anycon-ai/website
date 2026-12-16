import { getCollection } from 'astro:content'
import { pagePath, type Lang } from '../i18n'

export async function posts(lang: Lang) {
  const entries = await getCollection('blog')
  const byId = new Map(entries.map(entry => [entry.id, entry]))
  return entries.flatMap(entry => {
    const [locale, slug] = entry.id.split('/')
    const other = byId.get(`${locale === 'en' ? 'zh' : 'en'}/${slug}`)
    if (!other || !!other.data.draft !== !!entry.data.draft || other.data.order !== entry.data.order)
      throw new Error(`blog: check translations, draft and order for ${slug}`)
    if (locale !== lang || (entry.data.draft && process.env.BLOG_DRAFTS !== '1')) return []
    return [{ entry, data: entry.data, slug, href: pagePath(lang, `blog/${slug}`) }]
  }).sort((a, b) => b.data.date.localeCompare(a.data.date) || b.data.order - a.data.order)
}

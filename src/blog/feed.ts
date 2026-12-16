import type { APIRoute } from 'astro'
import { dicts, pagePath, type Lang } from '../i18n'
import { posts } from './load'

const escape = (s: string) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

export function feed(lang: Lang): APIRoute {
  return async ({ site }) => {
    const t = dicts[lang]
    const items = (await posts(lang)).filter(post => !post.data.draft).map(({ data, href }) => {
      const url = new URL(href, site).href
      return `<item><title>${escape(data.title)}</title><link>${url}</link><guid>${url}</guid>
        <description>${escape(data.description)}</description><pubDate>${new Date(data.date).toUTCString()}</pubDate></item>`
    })
    return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel><title>${escape(t.blog.title)}</title>
<link>${new URL(pagePath(lang, 'blog'), site)}</link><language>${t.htmlLang}</language>
<description>${escape(t.blog.description)}</description>${items.join('')}</channel></rss>`, {
      headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' },
    })
  }
}

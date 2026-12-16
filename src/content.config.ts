// 内容集合：用户文档。每种语言一个目录，文件名就是 slug，id 形如 `en/install`。
import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const docs = defineCollection({
  // id 直接用路径去掉扩展名：默认的 id 会把 en/index.md 折成 en
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/docs', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    // 搜索结果和社交卡片的描述，一句话
    description: z.string(),
    // 侧栏里的短名字，不给就用 title
    nav: z.string().optional(),
  }),
})

const blog = defineCollection({
  loader: glob({ pattern: '{en,zh}/*.md', base: './src/blog', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.preprocess(value => value instanceof Date ? value.toISOString().slice(0, 10) : value, z.iso.date()),
    kind: z.enum(['series', 'guide']).default('series'),
    order: z.number().int().optional(),
    cover: z.string(),
    coverAlt: z.string(),
    draft: z.boolean().optional(),
  }).refine(post => (post.kind === 'series') === (post.order !== undefined), 'Only series posts require an order'),
})

export const collections = { docs, blog }

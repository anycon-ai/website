// 文档侧栏：分组和顺序。页面标题来自各语言 Markdown 的 frontmatter，分组名来自 i18n 字典。
// 顺序就是新用户的路径：先装好、连上，再日常使用，最后是自建和参考。
// 'index' 是 /docs 本身。这里列出的每个 slug 在 en 和 zh 下都必须有文件，构建时检查。
export const docsNav = [
  { group: 'start', pages: ['index', 'how-it-works', 'install', 'agents'] },
  { group: 'devices', pages: ['devices', 'mirror', 'notifications'] },
  { group: 'work', pages: ['web-ui', 'projects', 'sessions', 'worktrees', 'preview', 'inbox-todos', 'twin', 'flows', 'rules', 'spaces'] },
  { group: 'automation', pages: ['cli', 'sdk', 'mcp'] },
  { group: 'selfHost', pages: ['self-host', 'hub-accounts', 'hub-operations'] },
  { group: 'reference', pages: ['privacy', 'configuration', 'troubleshooting', 'faq'] },
] as const

export type DocsGroup = (typeof docsNav)[number]['group']
export type DocSlug = (typeof docsNav)[number]['pages'][number]

// 按侧栏顺序排开，用来算上一页 / 下一页
export const docOrder: readonly DocSlug[] = docsNav.flatMap((g) => g.pages)

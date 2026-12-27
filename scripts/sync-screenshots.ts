// 从产品仓库一次更新媒体资料、agent 落地页和入门教程。只复制产品截图，不覆盖博客自己的示意图。
import { copyFileSync, existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const source = process.argv[2]
if (!source) throw Error('Usage: bun scripts/sync-screenshots.ts <anycon-repo> [--check]')
const check = process.argv.includes('--check')
const assets = fileURLToPath(new URL('../public/', import.meta.url))
const shots = new Set(['session', 'changes', 'preview', 'inbox'])
const figures = { privacy: 1, phone: 3, session: 5, inbox: 6, changes: 10, preview: 11, cli: 23 }
const mismatches: string[] = []

for (const lang of ['en', 'zh']) {
  function sync(name: string, dest: string) {
    const from = join(source, 'docs/assets/readme', lang, name + '.webp')
    const to = join(assets, dest)
    if (!check) copyFileSync(from, to)
    else if (!readFileSync(from).equals(readFileSync(to))) mismatches.push(dest)
  }
  for (const name of ['hero', 'mobile', 'flow', 'machines', ...Object.keys(figures)]) {
    sync(name, `press/${lang}/${name}.webp`)
    if (shots.has(name)) sync(name, `shots/${lang}/${name}.webp`)
  }
  // 官网单独截取了电脑和手机版的选择器。产品 README 还没收录时保留网站上的版本。
  for (const name of ['picker', 'picker-phone']) {
    if (existsSync(join(source, 'docs/assets/readme', lang, name + '.webp'))) {
      sync(name, `press/${lang}/${name}.webp`)
    }
  }
  const guide = 'blog/anycon-from-zero'
  sync('hero', `${guide}/hero-${lang}.webp`)
  for (const [name, number] of Object.entries(figures)) sync(name, `${guide}/fig-${number}-${lang}.webp`)
}
if (mismatches.length) throw Error('Outdated screenshots: ' + mismatches.join(', '))

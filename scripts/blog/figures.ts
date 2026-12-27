import { release } from '../../src/release'
import { guideFigures } from './guide'
import { chromium, type Page } from 'playwright'
import { readFileSync, writeFileSync } from 'node:fs'
import { dicts, type Lang } from '../../src/i18n'

const css = readFileSync('scripts/blog/figures.css', 'utf8')
const logo = readFileSync('public/logo.svg').toString('base64')
const paths = {
  list: 'M9 5h12M9 12h12M9 19h12M2 5l1.5 1.5L6 3M2 12l1.5 1.5L6 10M2 19l1.5 1.5L6 17',
  code: 'M7 7l-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  ok: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
  twin: 'M2 21v-2a5 5 0 0 1 5-5h3a5 5 0 0 1 5 5v2M12 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M16 4a3.5 3.5 0 0 1 0 6.5M18 14a5 5 0 0 1 4 5v2',
  lock: 'M7 10V8a5 5 0 0 1 10 0v2M4 10h16v11H4ZM12 14v3',
  flow: 'M2 3h7v6H2zM15 15h7v6h-7zM9 6h7q3 0 3 3v6M5 9v7q0 2 2 2h8',
  role: 'M3 8h7v8H3zM16 2h6v6h-6zM16 16h6v6h-6zM10 12h3V5h3M13 12v7h3',
  book: 'M5 3h15v18H5a2 2 0 0 1-2-2V5q0-2 2-2ZM8 3v18M12 8h4M12 12h3',
  mobile: 'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2ZM11 18h2',
  clock: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2',
  computer: 'M2 4h20v13H2zM12 17v4M8 21h8M6 8l2 2-2 2M11 12h4',
  machines: 'M8 2h8v6H8zM2 16h8v6H2zM14 16h8v6h-8zM6 16v-4h12v4M12 8v4',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M3 12h18M12 3Q4 12 12 21Q20 12 12 3',
  copy: 'M9 8h12v14H9zM15 5V2H3v14h3',
}
function icon(name: keyof typeof paths) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`
}

function illustrations(lang: Lang) {
  const t = dicts[lang]
  const f = t.figures
  const u = f.ui
  const form = f.projectForm
  const time = new Date(2026, 11, 21, 9).toLocaleString(lang, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })
  const circle = (name: keyof typeof paths) => `<div class="ring">${icon(name)}</div>`
  const steps = (['list', 'code', 'ok'] as const).map(
    (name, i) => `<section class="panel tile">${circle(name)}${t.why.steps[i].title}</section>`,
  )
  const topics = (
    ['twin', 'lock', 'flow', 'role', 'book', 'mobile', 'clock', 'computer', 'machines', 'globe'] as const
  ).map(
    (name, i) => `
    <section class="panel topic">${icon(name)}${f.topics[i]}<small>${String(i + 1).padStart(2, '0')}</small></section>`,
  )
  const events = (['copy', 'twin', 'code', 'ok'] as const).map(
    (name, i) => `<section class="event">${circle(name)}${f.timeline[i]}</section>`,
  )
  const w = t.demo.work
  const ui = t.demo.ui
  const s = w.flows_builtin_steps
  const roles = Object.values(w.flows_builtin_roles)
  const agents = ['OpenCode', 'Claude Code', 'Codex']
  const item = (i: number) => w.flows_mapItem.replace('{{number}}', String(i))
  const round = (i: number) => w.flows_loopRound.replace('{{number}}', String(i))
  const select = (value: string) => `<div class="box row space">${value}<small>⌄</small></div>`
  const roleRows = roles
    .map((role, i) => {
      const agent = agents[i]!
      const confirm = w.confirmPush.replace('{{agent}}', agent).replace('{{role}}', role)
      return `<div class="role"><b>${role}</b><div><small>${w.agent}</small>${select(agent)}</div>
      <div><small>${w.model}</small>${select(w.modelDefault)}</div>
      <small>${i === 1 ? w.dispatch_noPush : '□ ' + confirm}</small></div>`
    })
    .join('')
  const progress = (
    step: string,
    index: number,
    attempt: number,
    running = false,
  ) => `<div class="row progress ${running ? 'current' : ''}">
    <b>${step}</b><small>${item(index)}</small><small>${round(attempt)}</small>
    <span>${running ? w.flows_runStatus_running : w.flows_execStatus_ok}</span></div>`
  const actions = (last: string, danger = false) => `<div class="row actions">
    <button class="primary">${f.approve}</button><button>${f.redo}</button>
    <button class="${danger ? 'danger' : ''}">${last}</button></div>`
  const toReview = (task: string, summary: string, project: string) => `<div class="box todo">
   <b>${task}</b><small>${project}</small><p>${summary}</p>
   ${actions(f.openChanges)}</div>`
  const day = Array.from(
    { length: 24 },
    (_, i) =>
      `<i class="${[9, 10, 14, 15, 19].includes(i) ? 'person' : [0, 1, 6, 7, 12, 17, 22, 23].includes(i) ? 'auto' : ''}"></i>`,
  ).join('')
  // 手机局部画面用较窄的画幅，保证正文宽度下能看清操作。
  const portable = (height: number, html: string) => [height, html, 1040] as const
  const relay = `<div class="relay"><small>${f.cipher}</small><div></div>${icon('lock')}</div>`
  return [
    { slug: 'anycon-from-zero', figures: [] },
    {
      slug: 'stop-operating-your-agents',
      figures: [
        [540, `<div class="flow">${steps.join('<span class="arrow"></span>')}</div>`],
        [958, `<div class="grid">${topics.join('')}</div>`],
      ],
    },
    {
      slug: 'a-twin-for-the-work-you-repeat',
      figures: [
        [
          780,
          `<section class="panel">
        <div class="row space"><h2>${f.task}</h2><button>${u.edit}</button></div>
        <div class="box">${f.note}</div>
        <dl>
          <dt>${u.project}</dt><dd>api</dd>
          <dt>${u.due}</dt><dd>${u.none}</dd>
          <dt>${u.repeat}</dt><dd><em>${u.weekdays.replace('{{at}}', '09:00')}</em> · ${u.next.replace('{{time}}', time)}</dd>
          <dt>${u.each}</dt><dd>${u.twin}<a>${u.toMe}</a></dd>
        </dl>
      </section>`,
        ],
        [540, `<h2><em>09:00</em></h2><div class="timeline">${events.join('')}</div>`],
      ],
    },
    {
      slug: 'everything-except-allow',
      figures: [
        [
          960,
          `<section class="panel scope">
        <h2>${u.scope}</h2>
        <div class="muted">${u.projects}</div>
        <div class="row"><span class="check on">✓</span>parser<span class="check"></span>web<span class="check"></span>infra</div>
        <div class="cut"></div>
        ${u.maxSessions}<div class="box">2</div>
        <div style="margin-top:28px">${u.dailyDispatches}</div><div class="box">5</div>
      </section>
      <section class="panel row space scope">
        <div class="row">⌄ mac-mini <span class="dot"></span><small>${u.idle}</small></div>
        <button class="primary">${u.pause}</button><button>${u.lookNow}</button><button>${u.dryRun}</button>
      </section>`,
        ],
        [
          670,
          `<section class="panel history">
        <h2>${u.runs}</h2><small>⌄　2026-12-18</small>
        <div class="row"><span class="dot"></span>09:00<span class="muted">${u.tick} · ${u.done}</span>
        <small style="margin-left:auto">${u.processed.replace('{{count}}', '2')} · ${u.runJudges.replace('{{count}}', '2')}　⌄</small></div>
        <small>${u.agentWritten}</small>
        <div class="box"><a>${f.fixtureTask}</a><em>${u.wait}</em><span>${f.reason}</span></div>
      </section>`,
        ],
      ],
    },
    {
      slug: 'one-plans-one-builds-one-reviews',
      figures: [
        [
          936,
          `<section class="panel outline"><h2>${w.flows_builtin_name}</h2>
      <div class="box">${s.plan}</div><div class="box gate">${s.approve}</div>
      <div class="box"><div class="row space">${s.each}<small>${f.items}</small></div>
      <div class="box"><div class="row space"><em>${s.work}</em><small>${f.loop}</small></div>
      <div class="row pair"><div class="box">${s.build}</div><div class="box">${s.review}</div></div></div></div>
      <div class="box">${s.wrap}</div></section>`,
        ],
        [
          816,
          `<section class="panel"><div class="row space"><h2>${w.flows_builtin_name}</h2><a>${w.flows_runStatus_running}</a></div>
       <div class="row space sub"><small>${w.flows_dispatches.replace('{{used}}', '6').replace('{{limit}}', '74')}</small><button>${w.flows_pause}</button><button>${w.flows_cancelRun}</button></div>
       <div class="box"><em>${s.work}</em>
       ${progress(s.build, 1, 1)}${progress(s.review, 1, 1)}${progress(s.build, 2, 1)}${progress(s.review, 2, 1)}${progress(s.build, 2, 2, true)}
       </div></section>`,
        ],
      ],
    },
    {
      slug: 'the-writer-should-not-be-the-reviewer',
      figures: [
        [1000, `<section class="panel"><h2>${w.flows_builtin_name}</h2>${roleRows}</section>`],
        [
          712,
          `<section class="routes">${roles
            .map(
              (role, i) => `<div class="row">
        <div class="panel row">${icon((['list', 'code', 'ok'] as const)[i]!)}${role}</div><span class="arrow"></span>
        <div class="panel">${agents[i]}</div></div>`,
            )
            .join('')}</section>`,
        ],
      ],
    },
    {
      slug: 'it-remembers-why-you-said-no',
      figures: [
        [
          550,
          `<section class="panel"><h2>${ui.edit}　<code>src/export/date.ts</code></h2>
       <div class="box"><small>⌄　${ui.details}</small></div>
       <div class="row sub"><button class="primary">Allow</button><button>Allow Edit for this session</button><button>Deny</button>
       <a class="row">${icon('book')}${ui.record}</a></div></section>`,
        ],
        [
          670,
          `<section class="panel"><h2>${w.rules_title}</h2><div class="row tabs"><em>${f.pending}</em><span>${f.active}</span></div>
      <div class="box">${f.rule}<div class="row sub"><button class="primary">${f.confirm}</button><button>${f.editConfirm}</button><button>${f.reject}</button></div></div></section>`,
        ],
      ],
    },
    {
      slug: 'a-days-decisions-in-one-elevator-ride',
      figures: [
        portable(
          1150,
          `<section class="panel portable">
  <h2>${ui.inbox}</h2>
  <div class="group">${w.inbox_sections_now}　1</div>
  <div class="box selected">
    <div class="row space"><b>Run command</b><em>${f.approval}</em></div>
    <small>linux · upgrade</small>
    <div class="box"><code>$ pytest -k test_upgrade</code><small>${ui.cwd} /work/upgrade/v1</small></div>
    <div class="row actions"><button class="primary">Allow</button><button>Allow Bash for this session</button><button>Deny</button></div><div class="row"><a>${ui.record}</a></div>
  </div>
  <div class="group">${w.inbox_sections_review}　1</div>
  ${toReview(f.picker, f.resultText, 'laptop · web')}
  </section>`,
        ),
        portable(
          990,
          `<section class="panel portable">
  <small>${ui.todos}　/　${f.reviewPage}</small><h2>${f.picker}</h2>
  <div class="group">${f.result}</div><div class="box">${f.resultText}</div>
  <div class="group">${f.fileChanged} <a>+1</a> <span class="red">−1</span></div>
  <div class="box patch"><code>src/picker.ts</code>
  <code>− "${f.before}"</code><code>+ "${f.after}"</code></div>
  ${actions(f.drop, true)}
</section>`,
        ),
      ],
    },
    {
      slug: 'your-subscription-sleeps-eight-hours',
      figures: [
        [
          572,
          `<section class="panel day"><div class="row space"><span>☾</span><span>☀</span><span>☾</span></div><div class="track">${day}</div>
<div class="row"><i class="person"></i>${f.atDesk}<i class="auto"></i>${f.twinTime}</div></section>`,
        ],
        [
          896,
          `<section class="panel morning"><h2>${w.inbox_sections_review}　2</h2>
${toReview(f.repro, f.reproResult, 'mac-mini · api')}${toReview(f.compare, f.compareResult, 'mac-mini · cli')}</section>`,
        ],
      ],
    },
    {
      slug: 'agents-belong-where-the-code-lives',
      figures: [
        [
          628,
          `<h2>${f.encrypted}</h2><div class="row endpoints">
<section class="panel">${icon('computer')}${f.machine}</section>${relay}
<section class="panel">${icon('machines')}hub</section>${relay}
<section class="panel">${icon('mobile')}${f.phone}</section></div>`,
        ],
        portable(
          1090,
          `<section class="panel portable">
<div class="row space"><b>${ui.preview}</b><small>mac-mini · storefront</small></div>
<div class="row bar"><code>4173　⌄</code><code>/orders/184</code><span>↻</span></div>
<div class="shop"><h2>${f.order} #184</h2><div class="shipping"><b>${f.address}</b><p>${f.addressText}</p>
<div>https://example.com/pickup/north-entrance/building-3/locker-184</div>
<button>${f.editAddress}</button></div></div></section>`,
        ),
      ],
    },
    {
      slug: 'two-machines-one-crew',
      figures: [
        [
          502,
          `<section class="panel"><small>Linux · parser</small><div class="group">${w.agent}</div>
${select(`<span class="row">Claude Code · Mac mini ${icon('copy')}</span>`)}
<p class="muted">${f.location}</p></section>`,
        ],
        [
          680,
          `<section class="panel">
<div class="row space"><h2>${w.flows_runs}</h2><a>${w.flows_runStatus_running}</a></div>
<div class="box"><div class="row"><b>${f.check}</b><code>test</code><em>${f.onLinux}</em><span class="red">${f.failed}</span></div>
<div class="group">${f.output}</div>
<div class="box terminal"><code>parser.test.ts<br>ENOENT: no such file or directory,<br>open 'src/Parser.ts'</code></div>
</div></section>`,
        ],
      ],
    },
    {
      slug: 'remote-development-without-a-vpn',
      figures: [
        [
          716,
          `<div class="row endpoints outbound">
            <section class="panel">${icon('computer')}${f.machine}</section>
            <div class="dial"><small>${t.security.viz.dialsOut}</small><span class="arrow"></span></div>
            <section class="panel">${icon('machines')}hub</section>
            <div class="dial"><span class="arrow"></span></div>
            <section class="panel">${icon('mobile')}${f.phone}</section>
          </div>
          <div class="row unnecessary">${t.why.network.map((label) => `<span>${label}</span>`).join('')}</div>`,
        ],
        portable(
          936,
          `<section class="panel portable project-form">
            <div class="row space"><h2>${form.newTitle}</h2><span class="muted">×</span></div>
            <div class="modes"><span>${form.modeEmpty}</span><b>${form.modeClone}</b><span>${form.modeExisting}</span></div>
            <div class="group">${form.cloneUrl}</div>
            <div class="box">https://github.com/org/repo.git</div>
            <small>${form.cloneHint}</small>
            <div class="group">${form.nameOptional}</div>
            <div class="box muted">my-app</div>
            <button class="primary">${form.clone}</button>
          </section>`,
        ),
      ],
    },
  ] as const
}

async function render(page: Page, lang: Lang, width: number, height: number, body: string) {
  await page.setViewportSize({ width, height })
  await page.setContent(
    `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>${css}</style><body>${body}</body></html>`,
  )
  await page.evaluate(() => document.fonts.ready)
  if (await page.evaluate(() => document.body.scrollWidth > innerWidth || document.body.scrollHeight > innerHeight))
    throw Error('画面溢出')
}

async function save(page: Page, path: string) {
  const jpg = path.endsWith('.jpg')
  // Chromium 截图原生支持 JPEG，正文图用浏览器的 WebP 编码器。
  const png = jpg ? '' : (await page.screenshot()).toString('base64')
  for (let quality = 94; quality >= 70; quality -= 4) {
    const buffer = jpg
      ? await page.screenshot({ type: 'jpeg', quality })
      : Buffer.from(
          await page.evaluate(
            async ({ png, quality }) => {
              const img = new Image()
              img.src = 'data:image/png;base64,' + png
              await img.decode()
              const c = document.createElement('canvas')
              c.width = img.width
              c.height = img.height
              c.getContext('2d')!.drawImage(img, 0, 0)
              return c.toDataURL('image/webp', quality / 100).split(',')[1]
            },
            { png, quality },
          ),
          'base64',
        )
    if (buffer.length < 200000) {
      writeFileSync(path, buffer)
      return
    }
  }
  throw Error(path)
}

const selected = process.argv.slice(2)
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM_PATH,
})
try {
  const page = await browser.newPage()
  for (const lang of ['zh', 'en'] as const) {
    for (const { slug, figures } of illustrations(lang)) {
      if (selected.length && !selected.includes(slug)) continue
      const dir = 'public/blog/' + slug
      for (const [index, [height, html, width = 1440]] of figures.entries()) {
        await render(page, lang, width, height, `<main>${html}</main>`)
        await save(page, `${dir}/fig-${index + 1}-${lang}.webp`)
      }
      if (slug === 'anycon-from-zero') {
        for (const [index, html] of Object.entries(guideFigures(lang, icon))) {
          await render(page, lang, 1040, 1600, `<main class="guide">${html}</main>`)
          const height = await page.locator('main').evaluate(el => Math.ceil(el.getBoundingClientRect().height))
          await page.setViewportSize({ width: 1040, height })
          await save(page, `${dir}/fig-${index}-${lang}.webp`)
        }
        // 单独加载速查卡，避免切换语言时只改变 URL 的片段。
        await page.goto('about:blank')
        await page.setViewportSize({ width: 1500, height: 1900 })
        await page.goto(new URL(`./reference.html?v=${release}#${lang}`, import.meta.url).href)
        await page.evaluate(() => document.fonts.ready)
        const height = await page.locator('body').evaluate(el => Math.ceil(el.getBoundingClientRect().height))
        await page.setViewportSize({ width: 1500, height })
        await save(page, `${dir}/fig-29-${lang}.webp`)
      }
      const cover = readFileSync(dir + '/cover.webp').toString('base64')
      const title = readFileSync(`src/blog/${lang}/${slug}.md`, 'utf8').match(/^title: (.+)$/m)?.[1]?.replace(/^"(.+)"$/, '$1')
      if (!title) throw Error(slug)
      await render(
        page,
        lang,
        1200,
        630,
        `
        <div class="og" style="background-image:linear-gradient(90deg,#070811 0%,#070811e6 27%,transparent 58%),url(data:image/webp;base64,${cover})">
          <div class="row"><img src="data:image/svg+xml;base64,${logo}">Anycon</div>
          <h1 class="${slug === 'anycon-from-zero' ? 'guide' : title.length > (lang === 'zh' ? 14 : 35) ? 'long' : ''}"></h1>
        </div>`,
      )
      // 中文在短句边界换行，避免把人称和动词拆开。
      const headline =
        lang === 'zh' ? title.replace(title.length > 20 ? /，/g : /，/, '，\n').replace(' agent ', '\nagent ') : title
      await page.evaluate((headline) => {
        document.querySelector('h1')!.textContent = headline
      }, headline)
      await save(page, `${dir}/og-${lang}.jpg`)
    }
  }
} finally {
  await browser.close()
}

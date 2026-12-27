// 首页和无专属配图的链接预览。X 的手机回复会在图片底部叠一行标题，底部 110px 不放主要信息。
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { dicts, links } from '../src/i18n'
import { agentLogos } from '../src/components/demo/agentLogos'
import { icons, type IconName } from '../src/components/demo/icons'

const icon = (name: IconName, size: number) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`

const logo = readFileSync('public/logo.svg').toString('base64')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const lang of ['en', 'zh'] as const) {
    const { share: copy, demo } = dicts[lang]
    const requests = [
      { name: 'Claude Code', logo: agentLogos['claude-code'], node: 'Mac mini', task: demo.inbox.test, status: demo.ui.needsApproval },
      { name: 'Codex', logo: agentLogos.codex, node: 'Windows PC', task: demo.inbox.csv, status: demo.work.todos_activity_review },
    ]
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
      * { box-sizing:border-box }
      body { margin:0; width:1200px; height:630px; overflow:hidden; color:#f8fbff; font:600 42px system-ui;
        background:radial-gradient(ellipse 49% 85% at 78% 58%,#517bff 0%,#302ca0 54%,transparent),
          radial-gradient(ellipse 60% 40% at 15% 90%,#17387a70,transparent),linear-gradient(135deg,#070c20,#161948 75%,#131640) }
      .rings { position:absolute; inset:0; width:100%; height:100%; mask-image:linear-gradient(90deg,transparent 35%,black 69%) }
      main { position:absolute; top:53px; left:66px; white-space:nowrap }
      header, .bar, .address, .inbox, .agent { display:flex; align-items:center }
      header { gap:12px; letter-spacing:-1.5px; font-weight:670 }
      header img { width:64px; height:64px; margin-left:-5px }
      h1 { margin:52px 0 0; font-size:59px; font-weight:735; line-height:1.17; letter-spacing:-2px }
      h1 strong { font-weight:inherit; background:linear-gradient(105deg,#62e1ff,#99bfff 55%,#c6adff);
        -webkit-background-clip:text; color:transparent }
      :lang(zh) h1 { font-size:66px; line-height:1.22 }
      footer { margin-top:52px; color:#c5d6ff; font-size:29px; font-weight:510 }
      .phone { position:absolute; top:32px; left:701px; width:432px; padding:5px; border-radius:69px;
        transform:rotate(4deg); color:#f6f7fb; font-size:30px; font-weight:520; letter-spacing:-.5px; line-height:1.17;
        background:linear-gradient(110deg,#707a91,#ecf3ff 8%,#56617d 28%,#c6d3ef 53%,#555e77 88%,#d0dfff);
        box-shadow:inset 0 0 2px 1px #fff,0 0 0 2px #191e37,-14px 25px 50px #090e46b3 }
      .phone:before { content:''; position:absolute; left:-6px; top:175px; width:5px; height:54px; border-radius:4px;
        background:linear-gradient(#c0d3ea,#707d9f); box-shadow:0 70px 0 #a3b1d0 }
      .screen { background:#111316; border:11px solid #060607; border-radius:65px; overflow:hidden; height:815px }
      .browser { background:#e4e8f1; color:#151927; padding:0 14px 14px }
      .bar { justify-content:space-between; height:54px; padding:0 18px; font-size:21px; font-weight:700 }
      .bar:after { content:''; position:absolute; left:50%; transform:translateX(-50%); width:115px; height:32px; background:black; border-radius:20px }
      .address { background:white; border-radius:18px; padding:10px 15px; font-size:28px; box-shadow:0 1px 5px #14286226 }
      .address span { display:flex; align-items:center; gap:7px; margin:auto }
      .inbox { gap:12px; padding:14px 24px 5px; font-size:30px; font-weight:650 }
      article { margin:10px 18px; padding:11px 16px; background:#1d2028; border:1px solid #353842;
        border-radius:18px; white-space:nowrap; font-size:24px }
      .agent { gap:9px; font-size:25px; font-weight:650; margin-bottom:7px }
      .agent span { margin-left:auto; font-weight:500; font-size:21px; color:#bfc8e2 }
      .agent svg { flex:none; color:#afc1ff }
      article:first-of-type svg { color:#ffac80 }
      .status { display:block; width:fit-content; margin-top:7px; border-radius:2em; padding:4px 12px;
        color:#70e8b4; background:#12362b; font-size:21px }
      article:first-of-type .status { color:#ffd089; background:#412f13 }
    </style>
    <svg class="rings" viewBox="0 0 1200 630" fill="none" stroke-width="1.5" stroke="#8daaff" opacity=".28">
      ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="922" cy="308" rx="${301+i*18}" ry="${195+i*11}" transform="rotate(-34 922 308)"/>`).join('')}
    </svg>
    <main>
      <header><img src="data:image/svg+xml;base64,${logo}">Anycon</header>
      <h1>${copy.first}<br>${copy.second}<br><strong>${copy.third}</strong></h1>
      <footer>${copy.footer}</footer>
    </main>
    <div class="phone"><div class="screen">
      <div class="browser">
        <div class="bar">9:41
          <svg width="75" height="14" viewBox="0 0 75 14" fill="currentColor">
            <path d="M0 13V9h3v4zm5 0V7h3v6zm5 0V4h3v9zm5 0V1h3v12z"/>
            <path d="M23 4Q33 -4 43 4L33 14Z"/>
            <rect x="49" y="1" width="23" height="12" rx="3" stroke="currentColor" fill="none"/>
            <rect x="51" y="3" width="19" height="8" rx="1.5"/><rect x="73.5" y="5" width="1.5" height="4"/>
          </svg>
        </div>
        <div class="address"><b><small>A</small>A</b>
          <span>${icon('lock', 21)}${new URL(links.hub).host}</span>${icon('refresh-cw', 24)}
        </div>
      </div>
      <div class="inbox">${icon('menu', 27)}${demo.ui.inbox}</div>
      ${requests.map(r => `<article>
        <div class="agent"><svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="${r.logo}" /></svg>${r.name}<span>${r.node}</span></div>
        ${r.task}
        <span class="status">${r.status}</span>
      </article>`).join('')}
    </div></div></html>`)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, image => image.decode()))
      const main = document.querySelector('main')!.getBoundingClientRect()
      if (main.right > 675 || main.bottom > 520) throw Error('Headline exceeds safe area')
      for (const row of document.querySelectorAll('article')) {
        if (row.scrollWidth > row.clientWidth || row.getBoundingClientRect().bottom > 520) {
          throw Error(`Inbox item exceeds safe area ${row.textContent}`)
        }
      }
    })
    await page.screenshot({ path: `public/og-${lang}.jpg`, quality: 94 })
  }
} finally {
  await browser.close()
}

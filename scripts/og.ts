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
    const copy = dicts[lang].share
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
      * { box-sizing:border-box }
      body { margin:0; width:1200px; height:630px; overflow:hidden; color:#f8fbff; font:600 42px system-ui;
        background:radial-gradient(ellipse 49% 85% at 78% 58%,#517bff 0%,#302ca0 54%,transparent),
          radial-gradient(ellipse 60% 40% at 15% 90%,#17387a70,transparent),linear-gradient(135deg,#070c20,#161948 75%,#131640) }
      .rings { position:absolute; inset:0; width:100%; height:100%; mask-image:linear-gradient(90deg,transparent 35%,black 69%) }
      main { position:absolute; top:53px; left:66px; white-space:nowrap }
      header, .host, .status, .bar, .address, .session, .agent, .composer { display:flex; align-items:center }
      header { gap:12px; letter-spacing:-1.5px; font-weight:670 }
      header img { width:64px; margin-left:-5px }
      h1 { margin:42px 0 0; font-size:64px; font-weight:735; line-height:1.16; letter-spacing:-2px }
      h1 strong { font-weight:inherit; background:linear-gradient(105deg,#62e1ff,#99bfff 55%,#c6adff);
        -webkit-background-clip:text; color:transparent }
      :lang(zh) h1 { margin-top:30px; font-size:88px; letter-spacing:-2px; line-height:1.16 }
      .host { position:absolute; top:319px; gap:26px; font-size:35px; letter-spacing:-.7px }
      .mini { width:208px; margin-left:-4px; filter:drop-shadow(0 16px 16px #040829aa) }
      .status { gap:12px; margin-top:7px; color:#c5d6ff; font-size:27px; font-weight:500 }
      i { display:inline-block; width:14px; height:14px; border-radius:50%; background:#50edbb; box-shadow:0 0 14px #3ef9ad88 }
      .phone { position:absolute; top:52px; left:701px; width:432px; padding:5px; border-radius:69px;
        transform:rotate(4deg); color:#f6f7fb; font-size:30px; font-weight:520; letter-spacing:-.5px;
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
      .session { height:67px; justify-content:space-between; padding:0 21px; border-bottom:1px solid #353842; font-size:25px; font-weight:600 }
      .session i { width:12px; height:12px; margin-right:10px }
      .chat { padding:26px 21px; white-space:nowrap }
      .prompt { margin-left:auto; width:fit-content; padding:13px 21px; border-radius:24px 24px 6px; background:#3459ed }
      .agent { gap:10px; margin:28px 0 8px; font-weight:650; font-size:26px; color:#adc6ff }
      .reply { font-size:32px; font-weight:550 }
      .composer { margin-top:45px; padding:12px; gap:12px; border-radius:25px; border:2px solid #494f5e;
        background:#1d2028; font-size:21px; color:#b8becd }
      .composer svg:last-child { margin-left:auto; padding:6px; border-radius:50%; background:#426bff; color:white }
    </style>
    <svg class="rings" viewBox="0 0 1200 630" fill="none" stroke-width="1.5" stroke="#8daaff" opacity=".28">
      ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="922" cy="308" rx="${301+i*18}" ry="${195+i*11}" transform="rotate(-34 922 308)"/>`).join('')}
    </svg>
    <main>
      <header><img src="data:image/svg+xml;base64,${logo}">Anycon</header>
      <h1><strong>${copy.first}</strong><br>${copy.second}</h1>
      <div class="host">
        <svg class="mini" viewBox="0 0 240 163">
          <defs>
            <linearGradient id="metal"><stop stop-color="#65789d"/><stop offset=".08" stop-color="#afc0dd"/><stop offset=".52" stop-color="#eef3ff"/><stop offset=".86" stop-color="#bcc8e0"/><stop offset="1" stop-color="#57678f"/></linearGradient>
            <linearGradient id="top" x2="1" y2=".8"><stop stop-color="#fff"/><stop offset="1" stop-color="#a4b4da"/></linearGradient>
          </defs>
          <rect x="21" y="124" width="198" height="17" rx="8" fill="#101629"/>
          <path d="M5 65L35 14Q41 6 57 6H183Q199 6 205 14L235 65V107Q235 133 207 133H33Q5 133 5 107Z" fill="url(#metal)" stroke="#afb9cb"/>
          <path d="M7 61L35 14Q41 6 57 6H183Q199 6 205 14L233 61Q243 79 213 79H27Q-3 79 7 61Z" fill="url(#top)" stroke="#eff4ff" stroke-width="2"/>
          <rect x="60" y="102" width="17" height="6" rx="3" fill="#252f45"/><rect x="90" y="102" width="17" height="6" rx="3" fill="#252f45"/>
          <circle cx="161" cy="105" r="5" fill="#262b37"/><circle cx="203" cy="105" r="3" fill="#fff"/>
        </svg>
        <div>${copy.machine}<div class="status"><i></i>${copy.status}</div></div>
      </div>
    </main>
    <svg width="1200" height="630" fill="none">
      <path d="M590 437H607Q640 437 640 404V377Q640 344 673 344H720" stroke="#90ddff" stroke-width="4" stroke-dasharray="5 11" stroke-linecap="round"/>
      <circle cx="590" cy="437" r="6" fill="#90ddff"/>
    </svg>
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
      <div class="session">${icon('menu', 28)}<span><i></i>Mac mini</span>${icon('ellipsis', 28)}</div>
      <div class="chat">
        <div class="prompt">${copy.prompt}</div>
        <div class="agent"><svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor"><path fill-rule="evenodd" d="${agentLogos.codex}" /></svg>Codex</div>
        <div class="reply">${copy.reply}</div>
        <div class="composer">${icon('plus', 26)}${dicts[lang].demo.ui.placeholder}${icon('arrow-up', 39)}</div>
      </div>
    </div></div></html>`)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, image => image.decode()))
      for (const selector of ['main', '.host', '.reply']) {
        const box = document.querySelector(selector)!.getBoundingClientRect()
        if (box.bottom > 520 || (selector !== '.reply' && box.right > 675)) {
          throw Error(`${selector} exceeds safe area`)
        }
      }
      const chat = document.querySelector('.chat')!
      if (chat.scrollWidth > chat.clientWidth) throw Error('Chat text exceeds phone width')
    })
    await page.screenshot({ path: `public/og-${lang}.jpg`, quality: 94 })
  }
} finally {
  await browser.close()
}

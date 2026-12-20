// 首页和无专属配图的链接预览。X 的手机回复会在图片底部叠一行标题，底部 110px 不放主要信息。
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { dicts } from '../src/i18n'

const logo = readFileSync('public/logo.svg').toString('base64')
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  for (const lang of ['en', 'zh'] as const) {
    const copy = dicts[lang].share
    const screen = readFileSync(`public/shots/${lang}/changes.webp`).toString('base64')
    await page.setContent(`<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
      * { box-sizing:border-box }
      body { margin:0; width:1200px; height:630px; overflow:hidden; color:#f8fbff; font:600 42px system-ui;
        background:radial-gradient(ellipse 43% 69% at 85% 52%,#4871ff 0%,#2b3197 57%,transparent),
          radial-gradient(ellipse 70% 80% at 88% 8%,#2c276f,transparent),linear-gradient(150deg,#060919,#111639 68%,#0c1028) }
      .rings { position:absolute; inset:0; width:100%; height:100% }
      main { position:absolute; top:80px; left:65px }
      header { display:flex; gap:14px; align-items:center; letter-spacing:-1.5px; font-weight:670 }
      header img { width:66px; margin-left:-5px }
      h1 { margin:53px 0 35px; font-size:78px; font-weight:735; line-height:1.1; letter-spacing:-3.6px }
      h1 strong { font-weight:inherit; background:linear-gradient(100deg,#70dfff,#a8baff 54%,#cec0ff);
        -webkit-background-clip:text; color:transparent }
      :lang(zh) h1 { font-size:78px; letter-spacing:-2px; line-height:1.21; margin:39px 0 30px }
      p { margin:0; color:#d4daff; font-size:32px; letter-spacing:-.7px; font-weight:510 }
      .laptop { position:absolute; left:654px; top:131px; width:463px;
        transform:perspective(1400px) rotateY(-13deg) rotateZ(2deg); filter:drop-shadow(8px 34px 29px #090e36aa) }
      .screen { padding:13px 11px 15px; border:3px solid #97a0ba; background:#080911;
        border-radius:19px 19px 6px 6px; box-shadow:inset 0 0 0 2px #02050d, 0 1px 2px 2px #1d2349 }
      .screen:before { content:''; height:5px; width:5px; background:#202546; border-radius:50%; position:absolute; top:7px; left:50% }
      .screen img { display:block; width:100%; border-radius:6px; }
      .base { position:absolute; left:-8%; width:116%; height:21px; bottom:-12px; border-radius:2px 2px 22px 22px;
        background:linear-gradient(180deg,#e9f4ff 0%,#a1afca 33%,#7284a0 74%,#3a4267 97%) }
      .base:before { content:''; display:block; margin:auto; height:8px; width:90px; border-radius:0 0 10px 10px; background:#8391b3 }
      .mini { position:absolute; top:343px; left:596px; width:235px; filter:drop-shadow(-7px 25px 20px #060b2faa) }
      .status { position:absolute; top:418px; left:847px; display:flex; align-items:center; gap:11px; border-radius:30px;
        padding:13px 23px; font:600 24px ui-monospace,Menlo,monospace; color:#e9f2ff;
        background:#10192f; border:2px solid #616eaf; box-shadow:0 11px 24px #080c2f66 }
      .status i { width:15px; height:15px; border-radius:50%; background:#57e8b4; box-shadow:0 0 14px #3ef9ad77 }
    </style>
    <svg class="rings" viewBox="0 0 1200 630" fill="none" stroke-width="1.5" stroke="#8daaff" opacity=".24">
      ${Array.from({ length: 12 }, (_, i) => `<ellipse cx="922" cy="308" rx="${301+i*18}" ry="${195+i*11}" transform="rotate(-34 922 308)"/>`).join('')}
    </svg>
    <main>
      <header><img src="data:image/svg+xml;base64,${logo}">Anycon</header>
      <h1>${copy.first}<br><strong>${copy.second}</strong></h1>
      <p>${copy.detail}</p>
    </main>
    <div class="laptop"><div class="screen"><img src="data:image/webp;base64,${screen}"></div><div class="base"></div></div>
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
    <div class="status"><i></i>mac-mini</div></html>`)
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all(Array.from(document.images, image => image.decode()))
      const copy = document.querySelector('main')!.getBoundingClientRect()
      if (copy.right > 636 || copy.bottom > 510) throw Error('Share copy exceeds safe area')
    })
    await page.screenshot({ path: `public/og-${lang}.jpg`, quality: 94 })
  }
} finally {
  await browser.close()
}

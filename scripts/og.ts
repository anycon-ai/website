// 从首页同一份字典生成分享卡，无需启动预览服务器。
import { chromium } from 'playwright'
import { readFileSync } from 'node:fs'
import { dicts } from '../src/i18n'

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  const logo = readFileSync('public/logo.svg').toString('base64')
  for (const lang of ['en','zh'] as const) {
    const hero = dicts[lang].hero
    await page.setContent(`<!doctype html><html lang="${lang}"><style>
      body{box-sizing:border-box;height:630px;margin:0;background:radial-gradient(ellipse at 92% 0%,#252769,transparent 65%),#070811;
        color:#f5f6ff;font:600 38px system-ui;padding:72px 80px}
      header{display:flex;gap:18px;align-items:center}
      h1{margin:70px 0 26px;font-size:90px;letter-spacing:-.045em}
      p{margin:0;max-width:930px;font-size:65px;letter-spacing:-.03em;color:#bbb8ff;text-wrap:balance;line-height:1.22}
      body:lang(zh) p{max-width:15em}
      aside{position:absolute;right:80px;top:84px;font:26px monospace;color:#43c7fa}
    </style><body><header><img width="64" src="data:image/svg+xml;base64,${logo}">Anycon</header>
    <aside>anycon.ai</aside><h1></h1><p></p></body></html>`)
    await page.evaluate(({title,titleAccent}) => {
      document.querySelector('h1')!.textContent = title
      document.querySelector('p')!.textContent = titleAccent
    },hero)
    await page.screenshot({ path: `public/og-${lang}.jpg`, quality: 94 })
  }
} finally {
  await browser.close()
}

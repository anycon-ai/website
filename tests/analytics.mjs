// 本地构建和模拟网络，不向官网、Hub 或 Google 发送测试数据。
import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { chromium } from 'playwright'

const browser = await chromium.launch({ channel: 'chrome' })
// Astro 通过 rename 移动文件，临时目录需要与项目在同一卷。
const output = mkdtempSync(join(process.cwd(), '.analytics-test-'))
try {
  execFileSync('astro', ['build', '--outDir', output], {
    env: { ...process.env, GTM_CONTAINER_ID: 'GTM-TEST123' },
  })
  const context = await browser.newContext({
    viewport: { width: 375, height: 720 },
    permissions: ['clipboard-write'],
  })
  context.setDefaultTimeout(5000)
  const errors = []
  const scripts = []
  const hubRequests = []
  context.on('page', (page) => page.on('pageerror', (error) => errors.push(error.message)))
  await context.route('**/*', async (route) => {
    const request = route.request()
    const url = new URL(request.url())
    if (url.host === 'www.googletagmanager.com') {
      scripts.push(url.href)
      return route.fulfill({ contentType: 'application/javascript', body: '' })
    }
    if (url.host === 'hub.anycon.ai') {
      hubRequests.push([url.href, await request.headerValue('cookie')])
      return route.fulfill({ contentType: 'text/html', body: 'Hub' })
    }
    if (!['anycon.ai', 'preview.example.com'].includes(url.host)) {
      errors.push(url.origin)
      return route.abort()
    }
    let path = join(output, url.pathname)
    if (existsSync(path) && statSync(path).isDirectory()) path = join(path, 'index.html')
    return route.fulfill({ path: existsSync(path) ? path : join(output, '404.html') })
  })

  const queue = (page) => page.evaluate(() => window.dataLayer?.map((item) => item.event ? item : Array.from(item)))
  const page = await context.newPage()
  await page.goto('https://anycon.ai/?secret=test#private')
  const [consent, config, start] = await queue(page)
  assert.deepEqual(consent, ['consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  }])
  assert.equal(config[1].cookie_domain, 'none')
  assert.equal(config[1].page_location, 'https://anycon.ai/')
  assert.equal(start.event, 'gtm.js')
  assert.deepEqual(scripts, ['https://www.googletagmanager.com/gtm.js?id=GTM-TEST123'])
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.click('[data-choice=denied]')
  await page.goto('https://anycon.ai/zh/docs/install/')
  assert(await page.locator('#cookie-choice').isHidden())
  await page.click('[data-settings]')
  await page.click('[data-choice=granted]')
  assert.deepEqual((await queue(page)).at(-1), ['consent', 'update', { analytics_storage: 'granted' }])
  await page.locator('.copy-btn').first().click({ force: true })
  await page.waitForFunction(() => window.dataLayer.some((entry) => entry.event === 'install_copy'))
  assert.deepEqual((await queue(page)).at(-1), { event: 'install_copy' })
  await page.evaluate(() => {
    document.cookie = '_ga=example; Secure; Path=/'
    document.cookie = '_ga_ABC=example; Secure; Path=/'
    document.cookie = 'other=1; Secure; Path=/'
  })

  const other = await context.newPage()
  await other.goto('https://anycon.ai/')
  assert.equal((await queue(other))[0][2].analytics_storage, 'granted')
  await other.evaluate(() => {
    document.addEventListener('click', (event) => event.preventDefault())
    document.querySelector('a[href^="https://hub.anycon.ai"]').click()
    document.querySelector('a[href^="https://github.com/anycon-ai"]').click()
  })
  assert.deepEqual((await queue(other)).slice(-2), [{ event: 'hub_click' }, { event: 'github_click' }])
  const tab = await context.newPage()
  await tab.goto('https://anycon.ai/')
  await tab.evaluate(() => document.querySelector('a[href^="https://hub.anycon.ai"]').click())
  await tab.waitForURL('https://hub.anycon.ai/')
  assert.deepEqual(hubRequests[0], ['https://hub.anycon.ai/', null])

  const before = scripts.length
  await other.goto('https://anycon.ai/zh/website-privacy/')
  await other.click('[data-settings]')
  await other.click('[data-choice=denied]')
  await page.waitForFunction(() => window.dataLayer.at(-1)[2]?.analytics_storage === 'denied')
  assert.equal(await page.evaluate(() => document.cookie), 'other=1')
  for (const url of ['https://anycon.ai/privacy/', 'https://anycon.ai/zh/terms/', 'https://anycon.ai/404.html', 'https://preview.example.com/']) {
    await page.goto(url)
    assert.equal(await queue(page), undefined, url)
  }
  assert.equal(scripts.length, before)
  assert.deepEqual(errors, [])

  const { containerVersion: { tag, trigger } } = JSON.parse(readFileSync('docs/gtm-container.json', 'utf8'))
  assert.deepEqual(tag.map((entry) => entry.type), ['googtag', 'gaawe'])
  for (const entry of trigger) assert.equal(entry.filter[0].parameter[1].value, 'anycon.ai')
  console.log('Website analytics checks passed with mocked GTM and Hub.')
} finally {
  await browser.close()
  rmSync(output, { recursive: true, force: true })
}

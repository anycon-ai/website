type Choice = 'granted' | 'denied'
const key = 'anycon.analytics'

function preference(): Choice | null {
  try {
    const value = localStorage.getItem(key)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

function clearCookies() {
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.trim().split('=')[0]
    if (/^_ga(?:_[a-zA-Z0-9]+)?$/.test(name)) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Secure; SameSite=Lax`
    }
  }
}

export function setupAnalytics(root: HTMLElement) {
  const container = root.dataset.container
  if (!container || !/^GTM-[A-Z0-9]+$/.test(container)) return
  const measure = root.dataset.measure === 'true'
  const panel = root.querySelector<HTMLElement>('#cookie-choice')!
  const settings = root.querySelector<HTMLButtonElement>('[data-settings]')!
  const saved = preference()
  let current = saved ?? 'denied'

  // GTM 按顺序处理队列。首次事件之前先设好同意状态、Cookie 作用域及页面地址。
  const layer: unknown[] = []
  function gtag(..._args: unknown[]) {
    layer.push(arguments)
  }
  if (measure) {
    Object.assign(window, { dataLayer: layer })
    gtag('consent', 'default', {
      analytics_storage: current,
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    })
    gtag('set', {
      cookie_domain: 'none',
      cookie_expires: 90 * 86400,
      cookie_update: false,
      cookie_flags: 'SameSite=Lax;Secure',
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      ads_data_redaction: true,
      url_passthrough: false,
      page_location: location.origin + location.pathname,
      page_referrer: '',
    })
    layer.push({ 'gtm.start': Date.now(), event: 'gtm.js' })
    const script = document.createElement('script')
    script.async = true
    script.src = 'https://www.googletagmanager.com/gtm.js?id=' + container
    document.head.append(script)

    // 只传固定事件名，不把目标地址、命令或剪贴板内容传给统计服务。
    document.addEventListener('click', (event) => {
      const link = event.target instanceof Element && event.target.closest('a')
      if (!(link instanceof HTMLAnchorElement)) return
      if (link.origin === 'https://hub.anycon.ai') layer.push({ event: 'hub_click' })
      if (link.origin === 'https://github.com' && link.pathname.startsWith('/anycon-ai/')) layer.push({ event: 'github_click' })
    })
    document.addEventListener('anycon:install-copy', () => layer.push({ event: 'install_copy' }))
  }

  function apply(choice: Choice | null) {
    const next = choice ?? 'denied'
    if (measure && next !== current) gtag('consent', 'update', { analytics_storage: next })
    current = next
    if (next === 'denied') clearCookies()
    panel.hidden = !measure || choice !== null
    settings.setAttribute('aria-expanded', String(!panel.hidden))
  }

  root.hidden = false
  apply(saved)
  settings.addEventListener('click', () => {
    panel.hidden = !panel.hidden
    settings.setAttribute('aria-expanded', String(!panel.hidden))
    if (!panel.hidden) panel.querySelector<HTMLButtonElement>('button')?.focus()
  })
  for (const button of panel.querySelectorAll<HTMLButtonElement>('[data-choice]')) {
    button.addEventListener('click', () => {
      const choice = button.dataset.choice === 'granted' ? 'granted' : 'denied'
      try {
        localStorage.setItem(key, choice)
      } catch {
        // 存储不可用时仅在本页应用选择。
      }
      apply(choice)
      settings.focus({ preventScroll: true })
    })
  }
  window.addEventListener('storage', (event) => {
    if (event.key === key || event.key === null) apply(preference())
  })
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) apply(preference())
  })
}

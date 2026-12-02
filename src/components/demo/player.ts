// 首屏演示的播放器，浏览器里跑。读 timeline.ts 写进 HTML 的 data-* 属性：按时间显示、隐藏元素，逐字显示文字，
// 移动光标。场景按顺序自动轮播；用户点了标签就只播那个场景，播完停在终态。
// 没有 JS 时页面上就是构建出来的终态；系统要求减少动效时也只显示终态，这里只负责切换标签。

type Win = [number, number]
// [出发时刻, 到达时刻, 落点, 动作]：0 只移动，1 到达后点击，2 手指轻点
type PathStep = [number, number, string, 0 | 1 | 2]

interface Timed {
  el: HTMLElement
  wins: Win[]
  on: boolean | null
}
interface Chunk {
  node: Text
  full: string
  start: number
}
interface Typed {
  el: HTMLElement
  a: number
  b: number
  chunks: Chunk[]
  // 还没轮到的子元素整个藏起来：不然行内代码的底色、列表的圆点会先露出来
  blocks: { el: HTMLElement; start: number }[]
  total: number
  shown: number
}
interface Flag {
  el: HTMLElement
  attr: string
  a: number
  b: number
  on: boolean | null
}
interface Point {
  x: number
  y: number
}

// 按下的效果持续多久（秒）
const PRESS = 0.3
// 一帧最多推进多少毫秒：卡顿之后别一下跳过一大段，但慢设备上掉帧时时间照常走
const MAX_STEP = 250

const parseWin = (s: string): Win => {
  const [a = '0', b = ''] = s.split(':')
  return [Number(a), b === '' ? Infinity : Number(b)]
}
const ease = (p: number) => (p < 0.5 ? 4 * p * p * p : 1 - (-2 * p + 2) ** 3 / 2)

class Scene {
  readonly duration: number
  readonly path: PathStep[]
  readonly timed: Timed[] = []
  readonly typed: Typed[] = []
  readonly flags: Flag[] = []
  readonly canvas: HTMLElement
  readonly cursor: HTMLElement | null
  private pressed = new Set<Element>()

  constructor(readonly root: HTMLElement) {
    this.duration = Number(root.dataset.duration ?? '0')
    this.path = JSON.parse(root.dataset.path ?? '[]') as PathStep[]
    this.canvas = root.querySelector<HTMLElement>('[data-canvas]') ?? root
    this.cursor = root.querySelector<HTMLElement>('[data-cursor]')
    for (const el of root.querySelectorAll<HTMLElement>('[data-win]')) {
      this.timed.push({ el, wins: (el.dataset.win ?? '').split(' ').filter(Boolean).map(parseWin), on: null })
    }
    for (const el of root.querySelectorAll<HTMLElement>('[data-text]')) this.typed.push(collect(el))
    for (const el of root.querySelectorAll<HTMLElement>('[data-flag]')) {
      const [name = '', w = ''] = (el.dataset.flag ?? '').split(' ')
      const [a, b] = parseWin(w)
      this.flags.push({ el, attr: `data-${name}`, a, b, on: null })
    }
  }

  /** 画出 t 秒时的样子 */
  render(t: number, live: boolean) {
    for (const x of this.timed) {
      const on = x.wins.some(([a, b]) => t >= a && t < b)
      if (on !== x.on) {
        x.on = on
        x.el.hidden = !on
      }
    }
    for (const x of this.typed) {
      const n = t <= x.a ? 0 : t >= x.b ? x.total : Math.ceil(((t - x.a) / (x.b - x.a)) * x.total)
      if (n !== x.shown) reveal(x, n)
      x.el.toggleAttribute('data-typing', live && t > x.a && t < x.b)
    }
    for (const x of this.flags) {
      const on = live && t >= x.a && t < x.b
      if (on !== x.on) {
        x.on = on
        x.el.toggleAttribute(x.attr, on)
      }
    }
    // 按下的效果：点击和轻点之后的一小段时间
    const pressed = new Set<Element>()
    if (live) {
      for (const [, at, target, act] of this.path) {
        if (act !== 0 && t >= at && t < at + PRESS) for (const el of this.targets(target)) pressed.add(el)
      }
    }
    for (const el of this.pressed) if (!pressed.has(el)) el.removeAttribute('data-pressed')
    for (const el of pressed) el.setAttribute('data-pressed', '')
    this.pressed = pressed
    this.moveCursor(t, live)
  }

  private targets(name: string): HTMLElement[] {
    return [...this.root.querySelectorAll<HTMLElement>(`[data-target="${name}"]`)]
  }

  /** 落点中心在画布里的坐标（画布被缩放过，要换算回设计尺寸）。看不见的落点返回 null */
  private pointOf(name: string): Point | null {
    const el = this.targets(name).find((e) => e.getClientRects().length > 0)
    if (!el) return null
    const box = this.canvas.getBoundingClientRect()
    const r = el.getBoundingClientRect()
    const scale = box.width / this.canvas.offsetWidth || 1
    return { x: (r.left + r.width / 2 - box.left) / scale, y: (r.top + r.height / 2 - box.top) / scale }
  }

  private moveCursor(t: number, live: boolean) {
    const c = this.cursor
    if (!c) return
    const steps = this.path.filter((s) => s[3] !== 2)
    const first = steps[0]
    if (!live || !first || t < first[0]) {
      c.hidden = true
      return
    }
    // 从画布右下方出发
    let pos: Point = { x: this.canvas.offsetWidth * 0.8, y: this.canvas.offsetHeight * 0.95 }
    let down = false
    for (const [a, b, target, act] of steps) {
      if (t < a) break
      const dest = this.pointOf(target) ?? pos
      if (t >= b) {
        pos = dest
        down = act === 1 && t < b + PRESS / 2
      } else {
        const p = ease((t - a) / (b - a))
        pos = { x: pos.x + (dest.x - pos.x) * p, y: pos.y + (dest.y - pos.y) * p }
        down = false
        break
      }
    }
    c.hidden = false
    c.style.transform = `translate(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px)`
    c.toggleAttribute('data-pressed', down)
  }
}

function collect(el: HTMLElement): Typed {
  const [a, b] = parseWin(el.dataset.text ?? '0:0')
  const chunks: Chunk[] = []
  let total = 0
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const node = n as Text
    chunks.push({ node, full: node.data, start: total })
    total += node.data.length
  }
  const blocks: Typed['blocks'] = []
  for (const child of el.querySelectorAll<HTMLElement>('*')) {
    const firstText = chunks.find((c) => child.contains(c.node) && c.full.trim() !== '')
    if (firstText) blocks.push({ el: child, start: firstText.start + firstText.full.search(/\S/) })
  }
  return { el, a, b, chunks, blocks, total, shown: total }
}

function reveal(x: Typed, n: number) {
  x.shown = n
  for (const c of x.chunks) {
    const text = c.full.slice(0, Math.max(0, Math.min(c.full.length, n - c.start)))
    if (c.node.data !== text) c.node.data = text
  }
  for (const blk of x.blocks) blk.el.hidden = n <= blk.start
}

class Player {
  private readonly scenes: Scene[]
  private readonly tabs: HTMLElement[]
  private readonly stage: HTMLElement
  private readonly reduced = matchMedia('(prefers-reduced-motion: reduce)')
  private index = 0
  private t = 0
  private last = 0
  private raf = 0
  // 用户点过标签就不再自动轮播
  private autoplay = true
  private inView = false

  constructor(private readonly root: HTMLElement) {
    this.scenes = [...root.querySelectorAll<HTMLElement>('[data-scene]')].map((el) => new Scene(el))
    this.tabs = [...root.querySelectorAll<HTMLElement>('[role="tab"]')]
    this.stage = root.querySelector<HTMLElement>('[data-stage]') ?? root

    this.tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => this.choose(i))
      tab.addEventListener('keydown', (e) => {
        const n = this.tabs.length
        const to = { ArrowRight: i + 1, ArrowLeft: i - 1 + n, Home: 0, End: n - 1 }[e.key]
        if (to === undefined) return
        e.preventDefault()
        this.choose(to % n)
        this.tabs[to % n]?.focus()
      })
    })

    new IntersectionObserver(
      ([entry]) => {
        this.inView = entry?.isIntersecting ?? false
        this.kick()
      },
      { threshold: 0.2 },
    ).observe(this.stage)
    document.addEventListener('visibilitychange', () => this.kick())
    this.reduced.addEventListener('change', () => this.show(this.index))
    // 画布按容器宽度缩放。CSS 里已经用 tan(atan2()) 算了一遍，这里再算一遍给不支持的浏览器
    new ResizeObserver(() => this.fit()).observe(this.stage)

    this.show(0)
  }

  private get scene(): Scene {
    return this.scenes[this.index] as Scene
  }

  private get canPlay(): boolean {
    return !this.reduced.matches && this.inView && !document.hidden
  }

  private fit() {
    const viewport = this.stage.querySelector<HTMLElement>('[data-viewport]')
    const w = this.scene.canvas.offsetWidth
    if (viewport && w) this.stage.style.setProperty('--s', String(Math.min(1, viewport.clientWidth / w)))
  }

  private show(i: number) {
    this.index = i
    this.t = 0
    const live = !this.reduced.matches
    this.root.classList.toggle('playing', live)
    this.scenes.forEach((s, j) => (s.root.hidden = j !== i))
    this.tabs.forEach((tab, j) => {
      tab.setAttribute('aria-selected', String(j === i))
      tab.tabIndex = j === i ? 0 : -1
      tab.style.setProperty('--p', '0')
    })
    this.fit()
    this.scene.render(live ? 0 : this.scene.duration, live)
    if (!live) this.progress(1)
    this.kick()
  }

  private choose(i: number) {
    this.autoplay = false
    this.show(i)
  }

  private progress(p: number) {
    this.tabs[this.index]?.style.setProperty('--p', p.toFixed(4))
  }

  private kick() {
    if (this.canPlay && !this.raf && this.t < this.scene.duration) {
      this.last = performance.now()
      this.raf = requestAnimationFrame(this.frame)
    }
  }

  private frame = (now: number) => {
    this.raf = 0
    if (!this.canPlay) return
    this.t += Math.min(now - this.last, MAX_STEP) / 1000
    this.last = now
    const { duration } = this.scene
    if (this.t >= duration && this.autoplay) {
      this.show((this.index + 1) % this.scenes.length)
      return
    }
    this.t = Math.min(this.t, duration)
    this.scene.render(this.t, true)
    this.progress(this.t / duration)
    if (this.t < duration) this.raf = requestAnimationFrame(this.frame)
  }
}

for (const root of document.querySelectorAll<HTMLElement>('[data-demo]')) new Player(root)

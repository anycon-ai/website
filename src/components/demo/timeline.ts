// 首屏演示的时间线，构建时用：按顺序排节拍（等待、光标移动和点击、打字、流式输出），
// 算出每个元素在场景里出现、消失的时刻，写成 data-* 属性交给浏览器里的 player.ts 播放。
//
// 属性约定（player.ts 按同样的格式读）：
// - data-win="a:b c:"  可见的时间窗（秒），空格分隔；结尾留空表示一直可见到场景结束。
//                      构建时按「终态」给 hidden：最后还可见的不带 hidden，过程中的状态带 hidden。
//                      没有 JS 或减少动效时，看到的就是终态。
// - data-text="a:b"    在 [a, b] 之间按字逐个显示（打字、流式输出），之前为空，之后完整。
// - data-flag="名字 a:b" 在时间窗里给元素挂上 data-名字 属性（比如输入框的焦点态）。
// - data-target="名字"  光标或手指的落点。
// 场景根元素上：data-duration（秒）和 data-path（光标路径，JSON）。

export type Attrs = Record<string, string | boolean>

export interface Span {
  a: number
  b: number
}

// 光标路径的一步：[出发时刻, 到达时刻, 落点, 动作]。动作 0 只移动，1 到达后点击，2 手指轻点（不显示光标）
export type PathStep = [number, number, string, 0 | 1 | 2]

const round = (n: number) => Math.round(n * 100) / 100
const fmt = (n: number) => String(round(n))

// 中日韩字符打起来、读起来都比字母慢，按两个字符计
const weight = (text: string) => [...text].reduce((n, c) => n + (/[　-鿿＀-￯]/.test(c) ? 2 : 1), 0)

export class Timeline {
  t = 0
  readonly path: PathStep[] = []

  /** 往后等 s 秒，返回等完的时刻 */
  wait(s: number): number {
    this.t = round(this.t + s)
    return this.t
  }

  /** 占用 s 秒，返回这一段的起止 */
  span(s: number): Span {
    const a = this.t
    return { a, b: this.wait(s) }
  }

  /** 打字，每秒约 cps 个字符 */
  type(text: string, cps = 24): Span {
    return this.span(weight(text) / cps)
  }

  /** agent 的流式输出，比打字快得多 */
  stream(text: string, cps = 110): Span {
    return this.span(weight(text) / cps)
  }

  /** 光标移到落点，返回到达时刻 */
  move(target: string, dur = 0.7): number {
    const from = this.t
    this.wait(dur)
    this.path.push([from, this.t, target, 0])
    return this.t
  }

  /** 光标移过去并点击，返回按下的时刻 */
  click(target: string, dur = 0.7): number {
    const from = this.t
    const at = this.wait(dur)
    this.path.push([from, at, target, 1])
    this.wait(0.25)
    return at
  }

  /** 手指在手机上轻点，返回按下的时刻 */
  tap(target: string): number {
    const at = this.t
    this.path.push([at, at, target, 2])
    this.wait(0.3)
    return at
  }

  /** 场景根元素的属性：总时长（末尾停留 hold 秒）和光标路径 */
  scene(hold = 3.5): Attrs {
    return { 'data-duration': fmt(this.t + hold), 'data-path': JSON.stringify(this.path) }
  }
}

/** 时间窗：[a, b) 可见；b 省略表示一直可见。多段传多个 */
export function win(...windows: [number, number?][]): Attrs {
  const last = windows[windows.length - 1]
  const finalVisible = last !== undefined && last[1] === undefined
  return {
    'data-win': windows.map(([a, b]) => `${fmt(a)}:${b === undefined ? '' : fmt(b)}`).join(' '),
    hidden: !finalVisible,
  }
}

/** 从 a 起可见 */
export const from = (a: number): Attrs => win([a])

/** 从开头可见，到 b 消失 */
export const until = (b: number): Attrs => win([0, b])

/** 从 s.a 起可见（给了 end 就到 end 消失），在 s 这一段里逐字显示 */
export function text(s: Span, end?: number): Attrs {
  return { ...win([s.a, end]), 'data-text': `${fmt(s.a)}:${fmt(s.b)}` }
}

/** 在 [a, b) 里给元素挂上 data-名字 */
export function flag(name: string, a: number, b: number): Attrs {
  return { 'data-flag': `${name} ${fmt(a)}:${fmt(b)}` }
}

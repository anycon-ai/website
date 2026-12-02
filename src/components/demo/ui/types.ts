// 演示组件共用的类型。
import type { Attrs } from '../timeline'

// 状态色，和 Web UI 的 Tone 一致
export type Tone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'

// 随时间切换的一种样子：文字 / 颜色 + 它的时间窗
export interface Variant {
  text: string
  attrs?: Attrs
}
export interface Status {
  tone: Tone
  label: string
  pulse?: boolean
  attrs?: Attrs
}

// 左栏里一行会话的状态
export interface RowState {
  selected?: boolean
  // 整行的时间窗：新会话中途才出现
  attrs?: Attrs
  // 状态点，可以按时间换颜色
  dots?: { tone: Tone; pulse?: boolean; attrs?: Attrs }[]
  // 等你处理的数量「1」
  badge?: Attrs
}

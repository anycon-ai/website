// 动画画布的坐标。每个画面按固定大小的 viewBox 设计，HTML 节点用百分比定位到同一套坐标上，
// 这样 SVG 里的连线和 HTML 里的节点在任何宽度下都对得上。两种画布都是 16:9：
// 加密流程用 480 × 270，功能卡片里的小屏幕用 320 × 180（元素更少、字更大）。
export interface Canvas {
  w: number
  h: number
  // 节点盒子：左上角 (x, y)，宽 w，高 h（可省略，由内容撑开）
  box(x: number, y: number, w: number, h?: number): string
  // 只定一个点：元素以 (x, y) 为中心
  at(x: number, y: number): string
  // 只定左上角，宽度由内容撑开
  pos(x: number, y: number): string
  // 水平距离换成容器宽度单位，给 translate 动画用（画布是 inline-size 查询容器）
  cqw(dx: number): string
}

export function canvas(w: number, h: number): Canvas {
  const px = (v: number) => `${((v / w) * 100).toFixed(3)}%`
  const py = (v: number) => `${((v / h) * 100).toFixed(3)}%`
  return {
    w,
    h,
    box(x, y, bw, bh) {
      const parts = [`left:${px(x)}`, `top:${py(y)}`, `width:${px(bw)}`]
      if (bh !== undefined) parts.push(`height:${py(bh)}`)
      return parts.join(';')
    },
    at: (x, y) => `left:${px(x)};top:${py(y)};translate:-50% -50%`,
    pos: (x, y) => `left:${px(x)};top:${py(y)}`,
    cqw: (dx) => `${((dx / w) * 100).toFixed(3)}cqw`,
  }
}

export const big = canvas(480, 270)
export const card = canvas(320, 180)
export const box = big.box
export const at = big.at

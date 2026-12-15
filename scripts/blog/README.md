# 博客配图

## 封面

系列封面均用内置 imagegen 生成。每次生成一张，把下面通用段与对应场景用换行拼接。后续沿用这套纸上套色版画的画法，主体放右边，左边留暗，方便在分享图里排字。以已经发布的三张 cover.webp 核对颜色、颗粒和人物轮廓。逐张检查手指、关节、留白和画面里的杂字。封面本身不要排字。

通用段

```text
Wide 16:9 edge-to-edge editorial illustration, 1600 x 900. An atmospheric two-dimensional art print: bold cut-paper shapes, delicate dry brush edges and finely stippled ink on matte black paper. Deep midnight #070811 shadows, planes of cobalt #294CEB, ultramarine #426BFF and iris #6258F5, sparing luminous #43C7FA and #BBB8FF rim lights. Dramatic chiaroscuro, quiet and human. Put the whole focal scene in the RIGHT 55 percent with generous breathing room; leave the left 45 percent almost black, soft paper grain only. Clean silhouettes, no visible facial features. No typography, lettering, digits, glyphs, logos, UI, watermarks or borders. No plastic, CGI or photorealism.
```

### stop-operating-your-agents

```text
A lone adult developer in a dark shirt seen from behind, standing still, surveying three separate workbenches arrayed in a gentle arc before them. A different luminous, blank monitor glows at each empty desk, spilling pools of light onto the floor, as if the stations were working independently. Slightly elevated wide view. Keep hands concealed by the silhouette.
```

### a-twin-for-the-work-you-repeat

```text
Two matching seated figures at a long desk, in rear three-quarter view, in exactly the same pose, each working at a separate open laptop. One is a solid dark adult developer, the other is their translucent electric-blue twin, the desk faintly visible through them. Identical hair and shirts. The laptops conceal their hands. Light pools on the desk. Simple side-by-side composition.
```

### everything-except-allow

```text
Close-up metaphor for human consent. A single solid dark human hand enters from lower right, one extended index finger deliberately pressing a bright circular physical push button on a low plinth. A second ghostly translucent blue hand reaches down from the upper edge and its index finger stops well SHORT of the same button, a clear gap of air. Side view, two distinct wrists, natural hand anatomy with other fingers loosely curled and overlapping in silhouette, one button only. No people or faces in frame.
```

### one-plans-one-builds-one-reviews

```text
Three adult runners in profile on the sweeping curves of an athletics track, a relay handoff. The central blue runner and the violet runner ahead share a single luminous cyan baton in the instant of exchange. The third dark runner trails behind. Full bodies, believable athletic silhouettes, small simplified hands, no detailed fingers, solid blank shirts. Long shadows and curved blue lanes lead the eye toward the right.
```

### the-writer-should-not-be-the-reviewer

```text
An overhead editorial closeup. Two large hands in two different ink colors poised over the same single blank lavender sheet on a dark table. A cobalt hand from the lower right writes with a slim dark graphite pencil. A violet hand from the upper right holds a sharply contrasting vermilion red pen ready to review. Elegant correct grip, natural foreshortening, simplified fingers with overlapping silhouettes. A few tiny abstract geometric ink strokes only on the paper. No legible writing.
```

### it-remembers-why-you-said-no

```text
An open clothbound notebook seen at a slight angle from above. Luminous lavender pages gently curl at the gutter. Along the outer margins only, overlapping clusters of tiny abstract dry brush dashes and smudges of blue ink in several different tones suggest notes made at different times. Absolutely no legible writing. A single slim blue pencil and a thin ribbon bookmark cast long shadows.
```

### a-days-decisions-in-one-elevator-ride

```text
Close-up from the passenger’s point of view inside a quiet elevator. A single natural left hand coming up from the bottom right in a dark jacket sleeve holds a slim upright phone. The thumb rests along the left edge and the other fingers curl behind it. The completely blank pale blue screen casts bright light onto the fingertips. Behind, brushed metallic elevator doors meet at a vertical seam, a thin horizontal handrail. No buttons or indicators, no reflections of people.
```

### your-subscription-sleeps-eight-hours

```text
A desk late at night, seen from just behind an empty office chair with a gently curved back. A monitor still glowing, completely blank in pale blue, throws a rectangle of light onto a keyboard and a mug. The chair is pulled out slightly, no one there. Through a high window, just a few distant specks of blue light in the night.
```

### agents-belong-where-the-code-lives

```text
Low angle close-up of the corner of a wooden desk in a dark room. A small dark square desktop computer with rounded aluminum corners and one bright indicator light sits in the near foreground. A single delicate cyan filament of light rises in a long graceful arc from the computer to a much smaller upright mobile phone with an empty indigo screen on a far surface in the background to its right. No monitors, no hands, no icons.
```

### two-machines-one-crew

```text
Two distant workstations in separate pools of blue light in a vast dark space, seen from high above at a diagonal. At lower center-right a minimal wooden desk with a tiny low silver square desktop computer with rounded corners beside a monitor, at upper far right a second distant desk with a tall dark tower workstation and a second monitor. A single bright curved thread of cyan light bridges the wide dark gap between computers. Screens are empty soft gradients. No people.
```

### remote-development-without-a-vpn

```text
A night train passenger in the right foreground seen from behind and slightly to the side, an adult in dark silhouette by a rounded train window, head inclined toward the small glow of a phone in one hand, fingers hidden behind the phone. Outside, beyond a deep gulf of night, a distant apartment building with just one brightly lit window containing a small desktop computer and glowing blank monitor on a desk. A single hair-thin arc of luminous cyan light runs from this distant computer to the passenger’s phone across the night. The soft edge of the seat and the window frame convey the train interior. All important shapes including the lit window are on the right half. Contemplative and minimal, no facial detail.
```

把选中的 16:9 原图导出到 `public/blog/<slug>/cover.webp`，例如 `cwebp -q 89 -resize 1600 900 cover.png -o cover.webp`。每张成品小于 200,000 字节，封面由两种语言共用。

## 正文图和分享图

在根目录运行 `bun scripts/blog/figures.ts`。需要 Playwright 的 Chromium，也可以设置 `CHROMIUM_PATH` 指向本机 Chromium。命令读取仓库内的字典、Markdown 标题、封面和 logo，用离线网页重新导出两种语言的正文 WebP 和 1200 × 630 的 JPEG 分享卡片。无需启动网站或产品。命令后可加一个或多个文章 slug，只导出选中的文章。

界面图用产品文案，示意图用短标签。范围设置和暂停按钮来自不同位置，分成两个局部展示。正文按 `fig-1-zh.webp`、`fig-2-zh.webp` 的格式引用，英文用 en。图片下一行用斜体写图注。

### anycon-from-zero

```text
Night in a quiet apartment. Foreground on the right: a small luminous square mini computer with one cyan indicator on an empty wooden desk, cables trailing behind, an empty chair tucked in. Beyond the desk a distant adult silhouette on a balcony looks down at the soft glow of a phone, hands merged in silhouette, a few tiny blue city lights beyond. A diagonal shaft of moonlight connects the two depths. No monitor. Keep the left side in darkness.
```

教程正文使用产品的 hero 动图。用 `bun scripts/blog/figures.ts anycon-from-zero` 重新导出示意图、速查卡和分享卡片。速查卡的网页源文件为同目录的 `reference.html`，仅在导出时使用。产品素材来自 `docs/assets/readme/{zh,en}/`，保留原图，hero 等比缩小并保留动画。

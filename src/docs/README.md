# 用户文档的写法

`src/docs/` 是 anycon.ai/docs 的源文件。主仓库 [anycon-ai/anycon](https://github.com/anycon-ai/anycon) 的 `docs/` 是给开发者的设计文档（架构、协议、规格），这里是给**用户**的上手指南：怎么装、怎么连、怎么用、出了问题怎么办。两边分工不同，这里不复制规格，讲到细节就链接过去。

## 文件

- `en/<slug>.md`、`zh/<slug>.md`：每页两种语言各一份，文件名就是 URL（`/docs/<slug>`、`/zh/docs/<slug>`）。`index` 是 `/docs` 本身。
- `nav.ts`：侧栏的分组和顺序。加页面要同时加两种语言的文件和 `nav.ts` 里的一行，少一个构建就失败。
- 英文是真源，中文跟着英文：标题层级、小节顺序一致，右侧「本页内容」才对得上。

frontmatter：

```yaml
---
title: Pair browsers and phones   # 页面 H1，正文里不再写 H1
description: One sentence for search results and link previews.
nav: Devices                      # 可选，侧栏里的短名字
---
```

## 读者和口吻

- 读者是刚听说 Anycon 的人：会用终端，但不知道 daemon、hub、节点是什么。第一次出现的概念说一句它是什么，或者链接到 [How Anycon works](/docs/how-it-works/)。
- 每页开头一两句话：这页帮你做成什么事、什么时候需要它。然后直接进正题。
- 第二人称，短句，主动语态。写用户看到什么、做什么、接下来会发生什么。不写营销腔，不写「强大」「无缝」「轻松」。
- 先决条件放在最前面，不要让人做到第三步才发现缺东西。
- 操作写成编号步骤（`### 1. …` 小标题或有序列表），每步一件事；做完之后写「你应该看到……」，失败的话指向 [Troubleshooting](/docs/troubleshooting/) 的对应小节。
- 只写已经发布的功能。规格里标了「还没做」「计划」的不写；要提就明确说是计划中，链接 roadmap。
- 不写内部实现：不出现协议方法名（`node.enroll_approve`）、表名、ADR 编号。用户关心的是能做什么、看到什么、有什么限制。

## 格式

- 代码块标语言：` ```bash `、` ```powershell `、` ```toml `、` ```ts `。每块里是可以直接粘贴运行的命令，一行一条。
- **shell 代码块里不写行尾 `#` 注释**：macOS 默认的 zsh 在交互模式下不把 `#` 当注释，粘贴进去会变成命令参数。说明写在代码块前后的正文里。
- 示例值用具体的、一看就懂的：节点叫 `mac-mini`，项目叫 `my-app`，自建 hub 是 `https://hub.example.com`，公共 hub 是 `https://hub.anycon.ai`。
- 界面上的按钮、菜单、标签名用粗体，文字和 Web UI 里的完全一致：英文对照主仓库 `web/src/i18n/en.json`，中文对照 `zh.json`。路径写成 **Settings → Notifications**。
- 提示框用引用块（`>`），只放读者不能错过的一条：安全上的取舍、会丢数据的操作。一页最多一两个。
- 表格用来列选项、平台、命令，不用来排版段落。
- 站内链接写绝对路径、以 `/` 结尾：英文页 `/docs/<slug>/`，中文页 `/zh/docs/<slug>/`，可以带 `#小节`（`/docs/<slug>/#小节`）。不带 `/` 的地址线上会 301，搜索引擎会记成重定向页，构建时会报错。小节锚点是标题转成的 slug（中文标题的锚点就是中文），改标题时检查链接。
- 链接主仓库用 `https://github.com/anycon-ai/anycon/blob/main/…`。

## 中文

- 术语和主仓库 `README.zh-CN.md`、Web UI 的 `zh.json` 一致：节点、hub、daemon、设备、配对、短码、接入码、节点口令、项目、会话、空间、待处理、清单、规则、Twin、预览。
- 中文和英文、数字之间留一个空格；标点用全角，引号用「」。
- 不是逐句翻译：按中文的习惯写，意思和英文一致即可。

## 不可违反

- 隐私和安全的说法和主仓库 `README.md` 的 Privacy model 一致（主仓库 ADR-32）：说「hub 只看到元数据」「Web UI 的代码由 hub 下发」，不写「hub 永远看不到内容」。涉及这些的句子先对照 [Privacy and security](/docs/privacy/) 这一页和主仓库 `docs/privacy.md`。
- Anycon 不是沙箱：agent 以你的用户身份在你的机器上运行。不要写出暗示隔离的句子。
- 不写竞品的名字。支持的 agent（Claude Code、Codex 等）不算竞品。
- 命令和参数以主仓库 `crates/cli/src/` 里 clap 的定义为准，规格和代码不一致时按代码写，并告诉主仓库。

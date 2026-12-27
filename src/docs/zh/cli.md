---
title: 使用 CLI
description: 在终端里开会话、看 agent 干活、批准它的请求，可以在跑 agent 的机器上，也可以在任何一台和它配对过的电脑上。
---

你装的 `anycon` 既是 daemon，也是命令行客户端。在终端里可以开会话、看 agent 干活、回答它的权限请求、管理节点。在跑 agent 的那台机器上能用，在和它配对过的任何一台电脑上也能用：笔记本、服务器、CI runner 都行。

这一页讲两类命令、怎么让另一台机器配对、日常用法，以及给脚本用的输出约定，最后是全部命令的速查表。任何一条命令的全部选项，都可以用 `anycon help <命令>` 查看。

## 两类命令

- **本机管理**：`init`、`daemon`、`service`、`pair`、`passwd`、`devices`、`revoke`、`rename-device`、`doctor`、`audit`、`config`、`logs`、`export`、`import`。它们通过本机 socket（Windows 上是命名管道）和同一台机器上的 daemon 通信，从不经过 hub。要在跑 agent 的那台机器上运行。
- **客户端命令**：和会话、项目打交道的那些，比如 `agents`、`projects`、`ls`、`new`、`send`、`attach`、`approve`、`todo`、`mcp`。这时 CLI 是一台已配对的设备，和浏览器一样，经 hub 连到节点，端到端加密。

客户端命令的目标恰好是本机的 daemon 时，CLI 不绕 hub，直接走本机 socket。所以在 Mac mini 上，断网时 `anycon new` 也能用。客户端命令连哪个节点：

1. 给了 `--node mac-mini`：就是这个节点。它就是本机的 daemon 的话，走本机 socket。
2. 没给 `--node`：本机有 daemon 在跑，就用它。
3. 否则用这台机器配对过的唯一一个节点。配对了好几个的话，CLI 会让你用 `--node` 指定。

`--local` 总是走本机 socket。

## 在另一台机器上用 CLI

在那台机器上[安装 `anycon`](/zh/docs/install/)。不需要 `anycon init`，也不需要跑 daemon：CLI 作为客户端设备和你的节点配对。前提是节点已经在你的账号下；照[开始使用](/zh/docs/)配对过浏览器，就已经是了。

### 用短码配对

在跑 agent 的机器上：

```bash
anycon pair
```

也可以在 Web UI 里点**节点设置 → 设备 → 添加设备**。然后在另一台机器上：

```bash
anycon connect https://hub.anycon.ai --code 7K3P-Q2MX-4FWD-H8RT
```

你会看到 `Paired with node mac-mini (…) via https://hub.anycon.ai`。`--code` 也接受配对链接。在脚本里配对也用这个办法。`--name` 设置这台机器在节点设备列表里的名字，默认是主机名。

### 用账号接入

人不在节点旁边时，可以改为登录账号，再用一台已配对的设备给节点开门：

```bash
anycon connect https://hub.anycon.ai
```

CLI 会问你的邮箱，以及 hub 发到邮箱里的 6 位验证码。接着问选哪个节点（账号下有好几个的话），以及用什么方式解锁：

| `--via` | 你要做的 |
| --- | --- |
| `scan` | 终端里显示一个二维码。在已配对的手机上打开 Web UI，点**扫码批准新设备**，扫它。 |
| `approve` | 在一台已配对的设备上批准请求，再输入那台设备显示的 6 位码。 |
| `code` | 输入接入码：来自已配对设备上的**添加设备**，或节点上的 `anycon pair --enroll`。 |
| `password` | 输入节点口令（用 `anycon passwd` 设置）。 |

想跳过这些提问，就一次给全：`anycon connect https://hub.anycon.ai --node mac-mini --via password --email you@example.com`。账号接入需要交互式终端，脚本里请用短码配对。登录只用于这一步：CLI 是一台设备，不会一直保持账号登录。如果你的 hub 只提供 GitHub 或 Google 登录，请用短码配对。接入码和节点口令的细节见[配对浏览器和手机](/zh/docs/devices/)。

### 查看和移除配对

```bash
anycon nodes
anycon disconnect mac-mini
```

`anycon nodes` 列出这台机器配对过的节点、经过哪个 hub、是否在线。`anycon disconnect` 只在这台机器上忘掉配对；节点那边仍然列着这台设备，要在节点上吊销它：在节点上运行 `anycon revoke`，或者在 Web UI 的**节点设置 → 设备**里操作。

CLI 的设备密钥和 token 存在 `~/.anycon/client/<hub-host>/`，每个 hub 一套（`ANYCON_HOME` 可以改 `~/.anycon` 的位置）。能读到这些文件的人就能冒充这台设备，请像保管 SSH 密钥一样保管它们。

## 日常用法

### 1. 看看有什么

```bash
anycon projects
anycon agents
```

`anycon projects` 列出节点上的项目：workspace 里的文件夹，以及你关联进来的目录。`anycon agents` 列出 daemon 找到的 agent，以及它们的模型、思考等级和权限模式的 id。

### 2. 开一个会话

```bash
anycon new --project my-app "run the tests and fix whatever fails"
```

CLI 先打印会话 id，然后把 agent 的回复流式输出到终端。每次工具调用是一行灰字，比如 `▸ bash: cargo test`。这一轮结束时打印一行用量，然后返回。

- `--agent codex` 选 agent。只有不止一个 agent 就绪时才需要。
- `--model`、`--thinking`、`--mode` 的值是 `anycon agents` 列出的 id。
- `--worktree` 在新的 Git worktree 和分支里工作，`--here` 在项目目录本身工作。都不给就按节点的默认设置。见 [Worktree 与改动](/zh/docs/worktrees/)。
- `--file report.pdf` 附一个文件，重复使用可以附多个。
- 不给 `--project` 就是不属于任何项目的 scratch 会话。
- `--no-wait` 只打印会话 id 就返回。

### 3. 回答权限请求

agent 请求权限时，CLI 会显示它要做什么，以及 agent 给的选项，每个选项一个按键，比如 `[a] Allow`。输入按键或选项的序号，回车。请求很长时只显示前 2000 个字符，按 `v` 可以先看全文再回答。agent 给的控制字符和转义序列会显示成可见的文字，所以 agent 没法藏起命令的一部分，也没法改写屏幕上已经显示的内容。

同一个请求会出现在所有已配对的设备上。你在浏览器里回答了的话，CLI 会说明是哪台设备回答的，然后继续输出。

想在另一个终端里回答，或者晚点再回答：

```bash
anycon pending
anycon approve 4f2a
anycon deny 4f2a -m "leave the migrations alone"
```

`anycon pending` 列出等待回答的请求，请求 id 给一个不重复的前缀就够了。`approve` 只允许这一次，`approve --session` 允许到会话结束。agent 没有提供「只允许这一次」的选项时，`approve` 会报错，而不是给出更大的授权。

> `new`、`send`、`attach` 的 `--auto-approve` 会不问你就批准一次性的工具权限；切换模式、计划和提问仍然等你回答。Anycon 不是沙箱：agent 以你的用户身份运行，只在你能接受 agent 做任何事的地方用它。

### 4. 回到一个会话

```bash
anycon ls
anycon send last "now update the changelog"
anycon attach last
anycon cancel last
```

`anycon ls` 列出最近的 20 个会话；`--all` 包括已归档的，`--status waiting` 只看等你处理的。凡是要给会话的地方，都可以给完整 id、不重复的 id 前缀，或者 `last`（最近的那个会话）。

`send` 再发一条消息并流式输出回复。`attach` 先补上你错过的内容，再跟着会话往下看；Ctrl+C 只是断开，agent 继续干活。`cancel` 中断当前这一轮。`history` 打印整段对话。轮次、排队的消息和归档见[会话与审批](/zh/docs/sessions/)。

## 全局选项

下面这些对所有命令都有效，写在子命令前后都行。

| 选项 | 作用 |
| --- | --- |
| `--node <name>` | 用哪个节点，按名字或 id 前缀 |
| `--hub <url>` | 用哪个 hub，这台机器经过不止一个 hub 配对时用 |
| `--local` | 总是用本机的 daemon，走本机 socket |
| `--json` | 机器可读的输出 |
| `--no-color` | 不用颜色。设置 `NO_COLOR` 也一样 |
| `--timeout <secs>` | 每个请求最多等多久，默认 30 秒 |

## 输出与退出码

默认输出是给人看的。加 `--json` 后每条命令都输出 JSON；`new`、`attach`、`projects clone` 这类流式命令每行一个 JSON 事件。来自 agent 和会话的文字总是把控制字符转义后再显示，输出到管道时也一样；需要原样的内容请用 `--json`。错误写到 stderr，格式是 `error: <code>: <message>`。

| 退出码 | 含义 |
| --- | --- |
| 0 | 成功 |
| 1 | 一般错误，包括这一轮失败或被取消、配额用完、版本不兼容 |
| 2 | 参数或取值不对 |
| 3 | 节点离线，或者本机的 daemon 没在运行 |
| 4 | 没有配对或没有初始化，包括节点的公钥变了、设备疑似已被吊销 |
| 5 | 被拒绝：节点不允许这个操作，或者接入码、节点口令不对 |
| 130 | 按了 Ctrl+C |

## Shell 补全

`anycon completions <shell>` 输出补全脚本，支持 `bash`、`zsh`、`fish`、`powershell` 和 `elvish`。把它存到 shell 找补全的位置，目录不存在就先建好：

| Shell | 命令 |
| --- | --- |
| bash | `anycon completions bash > ~/.local/share/bash-completion/completions/anycon` |
| zsh | `anycon completions zsh > ~/.zfunc/_anycon`，再在 `~/.zshrc` 里 `compinit` 之前加上 `fpath=(~/.zfunc $fpath)` |
| fish | `anycon completions fish > ~/.config/fish/completions/anycon.fish` |
| PowerShell | 把 `anycon completions powershell \| Out-String \| Invoke-Expression` 加进 `$PROFILE` |

之后新开一个 shell。

## 已知限制：每台设备只有一条 hub 连接

hub 对每台设备只允许一条连接，而每条经过 hub 的 CLI 命令都会各开一条。所以在作为客户端配对的机器上，第二条远程命令会顶掉第一条的连接。比如 `anycon new` 还在输出时，你在另一个终端里运行 `anycon approve`，前者就会停下，以退出码 3 结束，并提示被另一个进程顶掉了。

远程命令请一条一条地跑：先 `anycon new --no-wait`，再用 `anycon pending` 和 `anycon approve`，想看进展时再 `anycon attach`。也可以在浏览器里回答请求。通过本机 socket 连节点的命令不受影响。

## 命令速查

### 安装与运行

| 命令 | 作用 |
| --- | --- |
| `anycon init` | 把这台机器设成节点：询问 hub、workspace 和名字，生成配置、密钥和 workspace 文件夹，然后问要不要启动 daemon、配对浏览器。见[安装 daemon](/zh/docs/install/) |
| `anycon daemon` | 在前台运行 daemon |
| `anycon service` | 后台服务的 `install`、`uninstall`、`start`、`stop`、`restart`、`status` |
| `anycon doctor` | 检查 daemon、hub 连接、agent 和服务，并给出修复办法。见[故障排查](/zh/docs/troubleshooting/) |
| `anycon config` | 读写 `config.toml`：`get`、`set`、`edit`，`path` 打印它的路径。见[配置](/zh/docs/configuration/) |
| `anycon logs` | 显示 daemon 的日志，`-f` 持续跟随 |
| `anycon stats` | 运行时长、会话数、磁盘占用和 hub 连接状态 |
| `anycon version` | 版本和平台 |
| `anycon completions` | 输出 shell 补全脚本 |

### 设备与配对

| 命令 | 作用 |
| --- | --- |
| `anycon pair` | 为新设备生成短码；`--qr` 画二维码，`--enroll` 生成接入码。见[配对浏览器和手机](/zh/docs/devices/) |
| `anycon passwd` | 设置、修改、停用或查看节点口令 |
| `anycon devices` | 列出和这个节点配对的设备 |
| `anycon revoke` | 吊销一台设备 |
| `anycon rename-device` | 给设备改名 |
| `anycon connect` | 让这台机器的 CLI 和节点配对，用短码或账号 |
| `anycon nodes` | 列出这台机器的 CLI 配对过的节点 |
| `anycon disconnect` | 在这台机器上忘掉和某个节点的配对 |

### 项目与 agent

| 命令 | 作用 |
| --- | --- |
| `anycon agents` | 列出 agent 及其模型和权限模式；`--refresh` 重新检测 |
| `anycon projects` | 列出项目，或者 `create`、`clone`、`link`、`unlink`、`browse`、`rename`、`trash`。见[项目](/zh/docs/projects/) |

### 会话

| 命令 | 作用 |
| --- | --- |
| `anycon ls` | 列出会话 |
| `anycon new` | 开一个会话，并跟着看第一轮 |
| `anycon send` | 给会话发消息，可以带文件 |
| `anycon attach` | 跟着看一个会话；Ctrl+C 只断开，不取消 |
| `anycon history` | 打印会话历史 |
| `anycon cancel` | 中断当前这一轮 |
| `anycon pending` | 列出等待回答的权限请求 |
| `anycon approve` | 批准一个权限请求 |
| `anycon deny` | 拒绝一个权限请求，可以附一句话 |
| `anycon search` | 在所有会话里全文搜索 |
| `anycon rename` | 改会话标题 |
| `anycon archive` / `unarchive` | 归档会话，或者取消归档 |
| `anycon delete` | 删除会话和它的历史 |
| `anycon promote` | 把 scratch 会话变成项目 |

### Worktree 与改动

| 命令 | 作用 |
| --- | --- |
| `anycon diff` | 查看会话的改动。见 [Worktree 与改动](/zh/docs/worktrees/) |
| `anycon sync` | 把 base 上的新提交合并进会话的分支 |
| `anycon worktrees` | 列出 Anycon 建的 worktree，或者 `remove` 其中一个 |

### 数据

| 命令 | 作用 |
| --- | --- |
| `anycon export` | 把会话历史和附件导出成 zip 文件。文件里是明文的对话内容 |
| `anycon import` | 从导出文件导入会话，已经存在的会话会跳过 |
| `anycon audit` | 查看节点的审计日志 |

### 清单、流程、规则、Twin 与 MCP

| 命令 | 作用 |
| --- | --- |
| `anycon todo` | 添加、列出、关闭清单项，或者把它交给 agent。见[待处理与清单](/zh/docs/inbox-todos/) |
| `anycon flow` | 列出和管理流程，从清单项开始运行，并查看进度。见[运行流程](/zh/docs/flows/) |
| `anycon rule` | 添加、确认和管理规则，告诉 agent 你希望怎么干活。见[规则](/zh/docs/rules/) |
| `anycon twin` | 配置 Twin，回答它的问题。见 [Twin](/zh/docs/twin/) |
| `anycon mcp` | 运行一个 MCP server，让别的 agent 操作会话。见[让别的 agent 操作会话](/zh/docs/mcp/) |

符合条件的一轮正在进行时，也可以让会话里的 agent 代你执行 `anycon todo run` 或 `anycon flow run`。见[从会话里派发](/zh/docs/inbox-todos/#请会话里的-agent-派发清单项)。

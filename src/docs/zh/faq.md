---
title: 常见问题
description: 开始用 Anycon 之前和之后，大家常问的问题的简短回答。
---

简短的回答，细节见各条后面链接的页面。

## 开始之前

### Anycon 收费吗？

Anycon 是开源的，许可证是 Apache-2.0。[hub.anycon.ai](https://hub.anycon.ai) 上的公共 hub 有免费套餐，每个账号一个节点（一台运行 daemon 的机器）。[自建的 hub](/zh/docs/self-host/) 没有这个限制。

agent 照旧由它们各自的提供方计费。Anycon 运行的是你已经登录的那些 agent CLI，不转卖 token。

### 需要 API key 吗？

Anycon 本身不需要。每个 agent 用它在你机器上已有的登录方式：订阅账号登录或者 API key，看你当初怎么给那个 agent 配置的。见 [Agent](/zh/docs/agents/)。

### 支持哪些 agent？

Claude Code 和 Codex 走原生 adapter，还有 Antigravity CLI，以及支持 Agent Client Protocol 的 agent，比如 Gemini CLI、OpenCode、Goose、Kimi Code、Qwen Code、Cursor、GitHub Copilot 和 Pi。其他 ACP agent 你也可以自己加。见 [Agent](/zh/docs/agents/)。

### 电脑必须一直开着吗？

是的。agent 跑在你的机器上，想连上它们的时候，机器得开着并联网。要全天候连得上的 Mac，请关掉自动睡眠。见[安装 daemon](/zh/docs/install/#别让机器睡着)。

### 手机上要装 app 吗？

不用。在手机浏览器里打开你的 hub 地址，配对就行。添加到主屏幕是可选的，但 iOS 上要收推送通知就得添加。见[通知](/zh/docs/notifications/)。

### daemon 能在哪些系统上跑？

macOS（Apple 芯片和 Intel）、Linux（x86_64 和 arm64）和 Windows（x64）。见[安装 daemon](/zh/docs/install/#支持的平台)。

## 隐私与安全

### hub 能看到我的代码和会话吗？

hub 转发的是端到端加密的流量，看得到的是元数据：哪个设备连哪个设备、什么时候、多少字节，加上设备名、账号标识这类账号层信息。会话历史留在你的机器上。

不过 Web UI 的代码由 hub 下发，所以用 Web UI 就是信任那个 hub 的运营者。敏感的工作请自建 hub，或者用 CLI、SDK。见[隐私与安全](/zh/docs/privacy/)。

### Anycon 是沙箱吗？

不是。agent 以你的用户身份跑在你的机器上，能访问你的文件和凭据。限制它们的是 agent 自己的权限审批，由你来回答。批准之前请看清每个请求。

### Anycon 收集遥测数据吗？

daemon 每天检查一次有没有新版本，anycon.ai 用这些请求统计活跃的 daemon。请求里只有版本、系统和架构，没有账号、设备或节点的标识。这个检查可以关掉。daemon、CLI 和 SDK 没有别的地方会连 anycon.ai。见[隐私与安全](/zh/docs/privacy/#每天一次的更新检查)。

### 还有谁能看到我的会话？

只有和你的节点配对过的设备能打开它的会话。光登录你的账号不够：新设备要先配对，或者用接入码、已配对设备的批准、节点口令解锁。见[配对浏览器和手机](/zh/docs/devices/)。

## 使用

### 能通过 Anycon 在我的机器上开一个终端吗？

不能，这是有意的：Anycon 没有远程 shell。你通过 agent 干活，批准它要执行的命令，也可以只读地浏览项目文件。如果你要的就是一个终端，SSH 才是合适的工具。

### 几个 agent 能在同一个仓库里干活吗？

能。给每个会话一个自己的 Git worktree 和分支，它们就不会互相踩到。见 [Worktree 与改动](/zh/docs/worktrees/)。

### 会话进行到一半关掉浏览器会怎样？

会话在你的机器上继续跑。agent 需要你回答时，请求会等着，你下次打开哪台已配对的设备，它就出现在哪台上。见 [Anycon 是怎么工作的](/zh/docs/how-it-works/#某一部分离线时)。

### 能用不止一台机器吗？

能。每台机器作为一个节点分别配对，还可以把它们分成「家里」「公司」这样的空间。公共 hub 的免费套餐每个账号一个节点。见[多台机器与空间](/zh/docs/spaces/)。

### 团队能共用一个节点吗？

Anycon 是为一个人驱动自己的 agent 设计的。`multi` 模式的 hub 可以容纳很多账号，每个账号有自己的节点，但团队内共享会话不在范围之内。

### 能写脚本调用吗？

能。`anycon` CLI 在任何终端里开始和跟踪会话，[TypeScript SDK](/zh/docs/sdk/) 在代码里做同样的事，[`anycon mcp`](/zh/docs/mcp/) 让别的 agent 操作你的会话。见[使用 CLI](/zh/docs/cli/)。

## hub

### 用公共 hub 还是自建？

想几分钟内试一下，就从公共 hub 开始。如果你的工作比较敏感、又想用 Web UI，或者需要不止一个节点，或者不想依赖别人的服务器，就自建。见[自建 hub](/zh/docs/self-host/)。

### 以后能从公共 hub 搬到自己的 hub 吗？

能。会话历史在你的机器上，不在 hub 上，所以不需要从 hub 导出任何东西。把 daemon 指向新的 hub，再重新配对你的设备就行。见[自建 hub](/zh/docs/self-host/)。

### hub 挂了怎么办？

远程设备需要等 hub 恢复。会话和历史保存在节点上。节点本机的 CLI 仍能用，已经开启[本地直连](/zh/docs/devices/#本地直连)并连上的本机浏览器也能继续使用。

## 帮助

### 有东西不工作，从哪里查起？

在跑 agent 的机器上运行 `anycon doctor`，然后看[故障排查](/zh/docs/troubleshooting/)。

### 在哪里报 bug、提需求？

在 [GitHub issues](https://github.com/anycon-ai/anycon/issues)。Web UI 的**帮助与反馈**也链接到那里。安全问题请私下报告，做法见[隐私与安全](/zh/docs/privacy/#报告安全问题)。

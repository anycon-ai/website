---
title: Agent
description: Anycon 能运行哪些 coding agent，daemon 怎么找到它们，以及怎么关掉某个 agent、添加别的 ACP agent、设置它们的默认选项。
---

Anycon 自己不带 agent。daemon 运行的是那台机器上已经装好、登录好的 agent CLI，用的是你自己的订阅和设置。这一页列出支持哪些 agent，讲 daemon 怎么找到它们，以及怎么关掉一个、添加一个，或者调整会话等它多久。

## 支持的 agent

| Agent | ID | 接入方式 | 命令和要求 |
| --- | --- | --- | --- |
| Claude Code | `claude-code` | 原生 adapter | `claude`，2.1.0 及以上 |
| Codex | `codex` | 原生 adapter | `codex`，`codex-cli` 0.157.0 及以上 |
| Antigravity CLI | `antigravity` | 原生 adapter | `agy acp` |
| Gemini CLI | `gemini` | ACP | `gemini --acp` |
| OpenCode | `opencode` | ACP | `opencode acp` |
| Goose | `goose` | ACP | `goose acp` |
| Kimi Code | `kimi` | ACP | `kimi acp` |
| Qwen Code | `qwen` | ACP | `qwen --acp` |
| Cursor | `cursor` | ACP | `cursor-agent acp` |
| GitHub Copilot | `copilot` | ACP | `copilot --acp` |
| Pi | `pi` | ACP | `pi-acp`，用 `npm i -g pi-acp` 安装 |
| 别的 ACP agent | 你起的名字 | ACP | 见[添加别的 ACP agent](#添加别的-acp-agent) |

**原生 adapter** 直接用 agent 自己的接口。[ACP](https://agentclientprotocol.com)（Agent Client Protocol）是很多 agent 都支持的开放协议，Anycon 用的是它的 v1。会话能做什么取决于 agent 本身，比如[规则](/zh/docs/rules/)只送得到接受系统提示词的 agent，通用的 ACP agent 不接受。

Gemini CLI 仍然可以经 ACP 使用，不过个人用户已经在 2026 年 6 月 18 日迁到了 Antigravity CLI。如果你也在其中，请改装 Antigravity CLI。

### 先在机器上登录 agent

Anycon 没法替你登录 agent：登录往往要在那台机器上开浏览器或者用终端。在机器上把 agent 运行一次，按它的提示登录：

| Agent | 登录方式 |
| --- | --- |
| Claude Code | `claude` |
| Codex | `codex login` |
| Antigravity CLI | `agy`，或者 `agy acp --login`。用 API key 的话设置 `GEMINI_API_KEY`。 |
| ACP agent | 用 agent 自己的登录命令，`anycon agents` 里有提示。 |

### 换账号后继续 Claude Code 会话

如果你在节点上换了 Claude 账号，Claude Code 可能拒绝继续用旧账号开始的会话。要继续用旧账号，先在节点上重新登录，再重试。要改用新账号，在会话里点**用现在的账号继续**。新账号会收到整段对话，包括 Claude 读过的文件，因此 Anycon 每次都会请你确认。

## daemon 怎么找到 agent

daemon 启动时，以及之后每隔一段时间，会逐个检查 agent：

1. 在 daemon 的 `PATH` 和几个常见的安装目录里找 agent 的命令，用第一个能运行的。
2. 检查版本，以及有没有登录。
3. 问 agent 有哪些模型、思考等级和权限模式。

Anycon 从不安装 agent，也不会用 `npx` 或 `uvx` 去下载。机器上没有这个命令，就算没安装。

Claude Code、Codex 和 Antigravity CLI 总是列出来，没装就显示**未安装**。表里的 ACP agent 要等命令装好之后才会出现。

### 看看 daemon 找到了什么

```bash
anycon agents
```

每个 agent 显示 ID、状态、版本和路径，下面是它的模型和权限模式。没就绪的 agent 会多一行 `issue:` 说明原因，一行 `hint:` 告诉你该运行什么。

Web UI 的**节点设置 → Agent** 里是同一份列表，每个 agent 有一个状态，比如**就绪**、**未安装**、**未登录**、**版本过低**、**已禁用**。

装好或登录了一个 agent 之后，不用等下一次定期检查，马上再查一次：

```bash
anycon agents --refresh
```

在 Web UI 里点**重新检测**。

### 服务用的不是终端里的 PATH

agent 在终端里能用，Anycon 却说没安装，多半是 daemon 看的 `PATH` 和你终端里的不一样。服务不是从你的终端里启动的，终端里设的东西它拿不到。

- **macOS 和 Linux**：daemon 启动时向你的登录 shell 要一份环境变量，用它（包括其中的 `PATH`）找 agent、启动 agent。你在 shell 配置文件里 export 的变量（比如 API key）也是这样传给 agent 的。它另外还会找 `~/.local/bin`、`~/.bun/bin`、`~/.cargo/bin`、`/opt/homebrew/bin`、`/usr/local/bin`、`~/.nvm/versions/node/*/bin`、`~/.volta/bin` 和 `~/.npm-global/bin`。把 agent 所在的目录写进 shell 的启动文件（zsh 是 `~/.zprofile` 或 `~/.zshrc`，bash 是 `~/.bash_profile` 或 `~/.profile`），然后重启 daemon。
- **Windows**：daemon 不经过 shell，用的是它启动那一刻的用户环境变量，另外还会找 npm、Scoop、Volta、Bun 和 Cargo 的常见目录。改了 `PATH` 之后重启 daemon；还是找不到的话，注销 Windows 再登录一次。

```bash
anycon service restart
```

也可以不让它找，直接给出程序的完整路径：

```bash
anycon config set agents.claude-code.command /Users/me/.local/bin/claude
anycon service restart
```

`anycon doctor` 会显示每个 agent 是在哪儿找到的；在登录 shell 的 `PATH` 之外找到的，它会提醒你。这样找到的 agent 如果还要一个运行时（比如 `node`），而 `PATH` 里也没有，照样会启动失败。

## 关掉或打开某个 agent

不想在新会话里看到某个 agent，就关掉它：

```bash
anycon config set agents.codex.enabled false
```

ACP agent 的键里多一段 `acp`：

```bash
anycon config set agents.acp.goose.enabled false
```

马上生效。这个 agent 仍然留在列表里，显示**已禁用**。把值改回 `true` 就重新打开。

## 添加别的 ACP agent

只要 agent 能通过标准输入输出讲 ACP，起个名字、给条命令就能加进来：

```bash
anycon config set agents.acp.my-agent.command "my-agent --acp"
anycon agents
```

- 名字写在键里：最多 32 个字符，只能用小写字母、数字、`-` 和 `_`。Anycon 已经在用的名字（比如 `claude-code`、`codex`、`antigravity`）不能用。
- 命令就是程序加参数，和你在终端里敲的一样。第一个词要能在 daemon 的 `PATH` 里找到，或者写完整路径。
- 不用重启就会出现。显示的名字取自 agent 自己报告的名字。

已经在列表里的 ACP agent，也用同样的方式改命令，比如 `agents.acp.opencode.command`。

ACP agent 不会说明自己哪些权限模式有风险，所以 Anycon 一律按普通模式对待。要把「agent 不问就动手」的模式标成危险，把它们的 ID 列出来（ID 以 `anycon agents` 显示的为准）。比如一个 ID 是 `full-auto` 的模式：

```bash
anycon config set agents.acp.my-agent.dangerous_modes '["full-auto"]'
```

## 启动超时

你发出一条消息后，会话会等 agent 的第一段输出。超过这个 agent 的启动超时还没有动静，这一轮就以 *agent did not respond within 2 minutes* 结束，你可以再发一次。等的不只是 agent 进程起来，还有模型的第一段回复，所以对话越长，等得越久。

缺省是 2 分钟。要给某个 agent 单独调整，打开**节点设置 → Agent**，找到它的卡片，在 **Agent 设置**里改**启动超时**。可以设 10 秒到 1 小时，马上生效。在机器上改：

```bash
anycon config set agents.claude-code.start_timeout 5m
```

ACP agent 的键是 `agents.acp.<id>.start_timeout`。

## 模型、思考等级和权限模式

Anycon 不内置模型和模式的列表，而是由 daemon 去问各个 agent。所以你看到的，就是这个 agent 在这台机器、这个账号下提供的选项：

- **模型**：Claude Code 给出的列表和你在 Claude Code 里用 `/model` 看到的一样，随账号和 CLI 版本变化；`~/.claude/settings.json` 或 `ANTHROPIC_MODEL` 里设的模型也会加进来。你还可以选**自定义…**，填任何它接受的模型 ID。Codex 给出它自己报告的模型，再加上 `~/.codex/config.toml` 里设的模型。ACP agent 列出什么就是什么，一个都不列的话就没有模型选择。
- **思考等级**：Claude Code 和 Codex 的等级随所选的模型变化。ACP agent 所有模型共用一组。
- **权限模式**：每个 agent 有自己的一套。Claude Code 有 `default`、`acceptEdits`、`plan`、`bypassPermissions` 等模式，Codex 有 `read_only`、`workspace`、`auto_review` 和 `full_access`。手动切换到危险模式时，Web UI 会要求确认。节点允许时，[新会话](/zh/docs/sessions/)或手动派发清单项时可以沿用 **Full Access** 等危险模式，此时会显示警告，不再要求确认。

要在一个节点上彻底隐藏危险模式：

```bash
anycon config set permissions.allow_dangerous_modes false
```

也可以在**节点设置 → 限制**里关掉**允许危险权限模式**。从已配对设备重新打开需要节点口令。

节点会记住新会话的默认选项。在**节点设置 → Agent** 里，每个 agent 都有**新会话的默认选项**，选好后点**保存为节点默认**，你所有设备上的新会话都会用它。

怎么给一个会话选这些、之后怎么改，见[会话与审批](/zh/docs/sessions/)。agent 不见了或者起不来，见[故障排查](/zh/docs/troubleshooting/#agent)。

项目所在的机器上没装 agent，也可以用[镜像](/zh/docs/mirror/)接入另一台节点上的 agent。

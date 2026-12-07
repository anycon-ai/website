---
title: 让别的 agent 操作会话
description: 运行 anycon mcp，让别的 agent 通过 MCP 工具列出、搜索、新建和操作你节点上的会话，权限请求仍然由你答复。
nav: MCP
---

`anycon mcp` 是一个 [MCP](https://modelcontextprotocol.io) server。把它注册到支持 MCP 的 agent 或编辑器里，那个 agent 就能列出你的项目和会话、阅读和搜索会话、新建会话、给会话发消息、记清单项。它没有答复权限请求的工具：这些仍然来问你。

适合的场景：让一个 agent 把活分给别的 agent，比如在另一个项目里开一个会话，再把它做了什么读回来。

## 开始之前

- 跑 MCP 客户端的那台机器上装了 `anycon`，见[安装 daemon](/zh/docs/install/)。
- 要么 daemon 就跑在这台机器上，要么这台机器的 CLI 已经和你要连的节点配过对，见[使用 CLI](/zh/docs/cli/)。
- 一个能通过 stdio 启动 server 的 MCP 客户端。

## 注册 server

server 的命令是 `anycon`，参数是 `mcp`。大多数客户端的配置写成这样：

```json
{ "mcpServers": { "anycon": { "command": "anycon", "args": ["mcp"] } } }
```

在 Claude Code 里，一条命令就行：

```bash
claude mcp add anycon -- anycon mcp
```

你应该在客户端里看到 `anycon` server 的十一个工具。daemon 没在跑时 server 照样能启动、列出工具，只是调用工具会返回错误，等 daemon 起来就好了。

客户端用它自己的 `PATH` 启动 `anycon`。找不到这个命令的话，改用 `which anycon` 打印出来的完整路径。如果你给 daemon 设了 `ANYCON_HOME`，在 server 的环境变量里也传同样的值。

## 本机，还是经过 hub

缺省情况下 server 通过本地 socket 连同一台机器上的 daemon。审计日志（`anycon audit`）把这些操作记成 `local-mcp`，和你自己敲的命令分得开。

要操作另一台机器上的会话，先把这台机器的 CLI 和那个节点配对，再加上 `--node` 和节点名：

```bash
claude mcp add mac-mini -- anycon mcp --node mac-mini
```

这样调用就经过 hub，和别的客户端一样端到端加密，节点把它们记在这台机器的 CLI 设备名下。hub 只看到元数据，比如消息的大小和时间。

## 工具

| 工具 | 作用 |
| --- | --- |
| `list_agents` | 节点上的 agent，以及它们的状态、模型和权限模式 |
| `list_projects` | 项目，带 Git 分支、有没有改动、有几个活动会话 |
| `list_sessions` | 会话，最近更新的在前。可以按项目或状态过滤 |
| `read_session` | 会话的状态和最近的消息，不含工具输出 |
| `search_sessions` | 在所有会话里全文搜索 |
| `create_session` | 新建会话并发出第一条消息。可以选项目、agent、模型、思考等级、权限模式，以及是否开自己的 worktree |
| `send_message` | 给一个会话发消息 |
| `cancel_turn` | 中断会话当前这一轮 |
| `get_diff` | 会话改了哪些文件，或者某个文件的补丁 |
| `list_todos` | 节点上的[清单](/zh/docs/inbox-todos/) |
| `add_todo` | 记一项。它标着 agent 记的，先放在**待处理**的「稍后」段 |

`create_session` 和 `send_message` 会等它们的消息开始的那一轮结束，最多等 `timeout_seconds`（缺省 50 秒，最多 600 秒）。结果里写明这一轮怎么结束的：

- `completed`：这一轮 agent 的最后一段话、会话状态和用量。
- `waiting_permission`：agent 请求了权限，调用立即返回。要由人在 Web UI 里答复，或者用 `anycon approve` 和 `anycon deny`。
- `still_running`：时间到了，这一轮还在继续。之后用 `read_session` 查看。

很多 MCP 客户端调用工具大约 60 秒就会超时。长任务保持缺省的超时，再用 `read_session` 去查。

## 它做不到的事

- **答复权限请求。** 没有任何工具能批准或拒绝。请求在已配对的设备上等你。
- **用危险的权限模式。** `create_session` 拒绝节点标为危险的模式（不问人就执行工具的模式），agent 的缺省模式是危险模式时也一样；`send_message` 拒绝给已经处在这类模式的会话发消息。启动 server 时加 `--allow-dangerous-modes` 才放开，而且节点自己的 `permissions.allow_dangerous_modes` 也要打开。
- **改会话的其他设置。** 不能传环境变量，也没有别的会话设置。
- **除了记一项之外改动清单。** 没有修改、关闭、删除清单项的工具，也没有规则和 Twin 的工具。
- **在 Anycon 的会话里开或操作会话。** server 如果跑在 Anycon 拉起的 agent 里（比如你在 Web UI 里开的一个 Claude Code 会话，而这个 Claude Code 配了 `anycon` server），`create_session`、`send_message` 和 `cancel_turn` 缺省都会拒绝，读取类的工具和 `add_todo` 照常能用。启动 server 时加 `--allow-nested` 才放开。

这两个标志和上面的 `--node` 一样写在 `mcp` 后面。确实需要时才加：缺省的设置是为了防止 agent 顺手开出没人看着的会话，或者一层套一层地开会话。

## 护栏，不是隔离

> 接上 `anycon mcp` 的 agent 拥有你的 CLI 的权限。上面这些限制在这个接口上，而不是套在 agent 外面：agent 能改自己的环境和 MCP 配置，能执行 shell 命令的 agent 也能直接运行 `anycon`。它开的每个会话仍然按 agent 的设置来问你要权限，像对待其他请求一样仔细看。见[隐私与安全](/zh/docs/privacy/#agent-和-anycon-的护栏)。

## 接下来

- [使用 CLI](/zh/docs/cli/)：把 CLI 和节点配对，在终端里操作会话。
- [TypeScript SDK](/zh/docs/sdk/)：在脚本里做同样的事。
- [会话与审批](/zh/docs/sessions/)：这样开出来的 agent 会问你什么。
- [待处理与清单](/zh/docs/inbox-todos/)：处理 agent 记的清单项。

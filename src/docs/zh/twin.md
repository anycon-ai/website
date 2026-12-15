---
title: Twin
description: 把清单项交给 Twin，它判断每一项该怎么办，并在你允许的项目里开 agent 会话去做。它不能批准权限请求。
---

Twin 跑在你节点上的 daemon 里。你把[清单项](/zh/docs/inbox-todos/)交给它，有变化的时候它就看一遍，判断每一项该怎么办，然后在你允许的项目里开 agent 会话去做。权限请求仍然由你答复，做回来的结果仍然由你验收。

Twin 不是一个聊天窗口。想让它做什么，记一项交给它；想知道它在干什么，看那一项和 Twin 页。

## Twin 做什么

Twin 每次醒来，把交给它的清单项发给一个模型（也就是你配置的判断后端），每一项拿回一个决定：

| 决定 | 会发生什么 |
| --- | --- |
| **派发** | Twin 为这一项开一个会话，和**让 agent 处理**一样，在新的 worktree 里、带着「不 push、不开 PR」。它可以附一段给 agent 的补充说明 |
| **问你** | 「待处理」里出现一个问题，你会收到通知 |
| **问顾问** | Twin 去问顾问后端（可以是更强的模型），再重新决定 |
| **等待** | 先不动，比如会话还在跑 |
| **交回给你** | 这一项回到你手上，附上 Twin 的理由 |
| **认为做完了，等你验收** | Twin 认为活干完了。这一项进入「待处理」的「待验收」段，由你来通过 |

有变化之后大约一分钟它会醒：有项交给了它、它开的会话一轮结束或者在等审批、你回答了它的问题。手上还有活的时候，它每 30 分钟也会看一次。

Twin 不能：

- **批准或拒绝权限请求。** 它开的会话用 agent 的无人值守模式（agent 有的话；Claude Code 是 `auto`）。agent 仍然提出的请求，都在「待处理」里等你。
- **push 或开 PR。** 它开的会话总是打开 agent 的「不 push、不开 PR」选项。所以 Twin 只能用有这个选项的 agent：Claude Code 有；Codex、Antigravity CLI 和通用 ACP agent 没有。
- **在你允许的项目之外干活**，也不能超出你给的会话数和派发次数。缺省是同时最多 2 个会话（总给你留至少一个名额），每天最多派发 10 次。
- **把一项标成完成。** 结果由你来通过。唯一的例外是你设成自动关闭的周期项。
- **碰 agent 记的项**，除非你已经收下了它。

同一项连续三次派发失败，或者它的会话 2 小时没有任何动静，Twin 就把这一项交回给你。

## 开始之前

- 节点上的 Anycon 是 0.4.1 或更新的版本。
- 节点上装好并登录了 Claude Code，Twin 开的会话用它。
- 在那台机器的 `config.toml` 里配好一个用来分拣的判断后端（第 1 步）。
- 想让 Twin 干活的项目是至少有一个提交的 Git 仓库。Twin 只在 worktree 里开会话。

## 1. 配置判断后端

在跑 daemon 的机器上打开配置文件：

```bash
anycon config edit
```

加一个后端，让 Twin 的分拣用它。下面这个每次调用时跑一次本机的 Claude Code，不带任何工具，不需要 API 密钥：

```toml
[judge]
triage = "cc"
daily_calls = 20

[judge.backends.cc]
kind = "agent"
agent = "claude-code"
timeout = "10m"
```

`daily_calls` 是所有判断任务每天合计的调用上限。每次有项要看的唤醒至少用一次。`[judge]` 这一段改完不用重启就生效。运行 `anycon doctor`，`judge` 那一行应该显示这个后端可用。想直接调用模型 API，见[配置](/zh/docs/configuration/)。

## 2. 选 Twin 能进的项目

1. 在 Web UI 里打开**节点设置 → Twin**。
2. 在**范围和预算**里勾选**能进哪些项目**，**Agent** 选 Claude Code。**模型**、**模式**、**同时几个会话**、**每天派发几次**可以不改。
3. 点**保存范围**。第一次保存时 Twin 保持暂停，并先试跑一次：只给出它打算怎么做，不执行任何动作。
4. 看过计划，点**就这么办**。

你应该在 Twin 页上看到状态是**开着**。如果写的是**未配置**，下面会列出缺什么：项目，或者分拣后端。

在 CLI 里同样的事是 `anycon twin set --projects my-app,api --agent claude-code`。有了项目和分拣后端，Twin 就开始工作，所以想先看计划的话，先运行 `anycon twin dry-run`。

## 3. 把一项交给 Twin

- 记一项的时候，把**谁来做**设成**交给 Twin**。
- 已经记下的项，打开它点**交给 Twin**；点**我自己做**就收回来。
- 在 CLI 里：`anycon todo add "把 lint 配置升级到新的预设" --project my-app --twin`，或者 `anycon todo assign 3f2a twin`。

这一项没有项目的话，Twin 会从允许的项目里选一个，或者来问你。agent 记的项要先收下。周期项也可以交给 Twin，这样每次复制出来的那一份都交给它。

大约一分钟后，这一项的「经过」里会出现 Twin 的决定和理由，以及它开的会话的链接。

## 看 Twin 在做什么

点左栏底部的 **Twin**（手机上在菜单里）。每个节点一张卡片：状态，今天的唤醒、派发和判断调用次数，正在处理什么、什么在等你，以及运行记录，每个决定都带着理由。卡片上的按钮：

- **暂停**：不再唤醒、不再派发。已经在跑的会话照常跑完。
- **恢复**：先试跑一遍，你点了**就这么办**才真的恢复。
- **现在看一眼**：大约一分钟内唤醒 Twin。
- **试跑一遍**：显示 Twin 现在会怎么做，不执行任何动作。

**问题。** Twin 问你的事出现在「待处理」的「现在」段，同时有通知。在那里回答，Twin 会再醒一次。问题不会过期。回答前勾上**以后都这样**，Anycon 会打开编辑框，让你把这次的回答写成一条[规则](/zh/docs/rules/)。

**接手。** 你在 Twin 开的会话里发了消息，这一项就标成**你接手了**，回到你手上。之后 Twin 不再碰它，直到你再交给它。

**PR。** Twin 开的会话之后有了 PR（比如你在验收页点了**提交、推送并开 PR**），PR 的检查失败、被合并或关闭、有了新的评审时，Twin 也会醒。daemon 只用你本机的 `gh` 读 PR 的状态，从不读评审和评论的正文。

## 跨节点使用 Twin

一个节点（A）上的 Twin 可以在另一个节点（B）上记项、开会话，范围是 B 对它开放的项目。两个节点要在同一个 hub 上；自建的 hub 要 0.4 或更新的版本。在 B 上，A 的 Twin 是一台受限的设备，只能碰它自己记的项和它开的会话。它能做什么由 B 的主人来定，缺省什么都不开放。

你需要一个同时和两个节点配过对的浏览器：

1. 打开 A 的**节点设置 → Twin**，在**使用别的节点**下面点**添加**。
2. 选 B，点**连接**。两个节点在不同的[空间](/zh/docs/spaces/)里时，会请你再确认一次，因为任务和清单的文字会越过这条界线。
3. 打开 B 的**节点设置 → Twin**，在**被别的节点使用**下面，点 A 的 Twin 旁边的**范围**，开放它能用的项目，然后保存。

要停止，在 A 上点**断开**，再到 B 的**设备**标签里吊销 A 的 Twin 设备。如果 B 根本不该被这样使用，在 B 上运行：

```bash
anycon config set twin.accept_links false
```

用 CLI 的话：在 B 上运行 `anycon twin link-code`，在 A 上运行 `anycon twin link <短码> --peer <B 的节点 id>`，再在 B 上运行 `anycon twin set --requester <设备> --projects my-app`。在 CLI 和某个节点配过对的机器上，`anycon nodes` 能看到那个节点的 id；在 B 上，`anycon devices` 会列出 A 的 Twin 设备。

## 用 CLI

| 命令 | 作用 |
| --- | --- |
| `anycon twin status` | 状态、范围和今天的用量 |
| `anycon twin set` | 改范围：`--projects`、`--agent`、`--model`、`--mode`、`--max-sessions`、`--daily-dispatches` |
| `anycon twin pause` / `resume` | 暂停或恢复。已经在跑的会话照常跑完 |
| `anycon twin dry-run` | 显示 Twin 现在会怎么做，但不做。计一次判断调用 |
| `anycon twin wake` | 让 Twin 现在看一眼 |
| `anycon twin runs` | 最近的运行和每个决定 |
| `anycon twin questions` / `answer <id> <text>` | 列出没回答的问题，回答其中一个 |
| `anycon twin links` / `unlink <node>` | 这个节点的 Twin 在用哪些节点；忘掉其中一个 |

## 护栏，不是隔离

> Twin 的这些限制是护栏，不是沙箱。「不 push、不开 PR」是按命令的写法拦的，用脚本去 push 照样拦不住。分拣时，交给 Twin 的清单项、之前的结果、它问的问题和你的回答，以及生效的规则，都会发给判断后端：`agent` 后端由本机的 agent CLI 发给它的模型服务；`api` 后端由 daemon 经 HTTPS 直接发给模型服务，不经过 hub。混进清单项或报告里的注入文字，最多能让 Twin 对某一项选错动作，不能让它批准权限请求，也不能让它改清单项的文字。见[隐私与安全](/zh/docs/privacy/#agent-和-anycon-的护栏)。

想在一台机器上彻底关掉 Twin，在那台机器上用 `anycon config set` 把 `twin.enabled` 设成 `false`。已配对的设备可以远程关掉它，但不能远程重新打开。

## 接下来

- [待处理与清单](/zh/docs/inbox-todos/)：验收 Twin 开的会话做回来的结果。
- [规则](/zh/docs/rules/)：告诉 Twin 和它派出的 agent 你要的做法。
- [配置](/zh/docs/configuration/)：判断后端和 `[twin]` 的设置。
- [多台机器与空间](/zh/docs/spaces/)：连接节点之前先把它们分好组。
- [流程](/zh/docs/flows/)由你在清单项上开始，按预定的步骤执行。

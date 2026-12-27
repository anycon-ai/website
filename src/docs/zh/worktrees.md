---
title: Worktree 与改动
description: 给每个会话一个自己的 Git worktree 和分支，看它相对 base 的 diff，和 base 保持同步，做完之后清理干净。
---

两个 agent 在同一份检出里改代码，会互相覆盖对方的改动。worktree 解决的就是这个：每个会话在同一个仓库里有自己的文件夹和自己的分支，几个 agent 可以同时在一个项目里干活。这一页讲怎么在 worktree 里开会话、看它改了什么、做完之后怎么清理。

> worktree 让几个 agent 的改动互不干扰，但它不是隔离。agent 仍然以你的用户身份运行，worktree 之外的东西，只要权限模式允许，它照样能读能写。

## 开始之前

- 项目是一个 Git 仓库，项目目录就是仓库的根目录，并且仓库里至少有一个提交。勾着**初始化 Git 仓库**新建的项目，在你提交第一次之前是没有提交的。
- 可选：在那台机器上装好并登录 GitHub CLI `gh`，用来查看分支对应 PR 的状态。

## 在 worktree 里开始会话

1. 打开项目，点**新会话**。
2. 在输入框上方、项目名旁边，点开显示工作位置的那个按钮。手机上也在输入框上方选择工作位置。
3. **工作位置**选**新 worktree**。
4. **基于**选从哪个分支开始，可以选**本地分支**或**远端分支**。默认是当前分支的上游（比如 `origin/main`），没有上游就是当前分支本身。
5. **分支**留空就自动起名，也可以自己填。
6. 写下要做的事，发送。

会话头部先显示**正在创建 worktree…**，接着对话里出现一行「已在 worktree anycon/fix-the-login-redirect 中开始（基于 origin/main）」，然后 agent 在新文件夹里开始干活。

Anycon 做了这几件事：

- 在项目里建了 `.anycon/worktrees/<名字>` 文件夹，从 base 拉出一条新分支；并把 `/.anycon/` 加进仓库的 `.git/info/exclude`，所以这个文件夹不会出现在 `git status` 里。
- 分支名是 `anycon/` 加上你第一条消息开头的几个词。消息里没有能用的词（比如是中文）时，随机取一个两个词的名字。
- 项目里有 `.worktreeinclude` 的话，把里面列出的被忽略文件复制过去（见下文）。

Git 项目里的新会话默认在新 worktree 里开始。选**当前目录**，agent 就直接在项目目录里、在那里当前检出的分支上干活。

### 带上 Git 忽略的文件

新 worktree 里只有 Git 跟踪的文件。`.env` 这类文件没有，`node_modules` 这类装好的依赖也没有，所以 agent 可能要先装一遍依赖。想把某些被忽略的文件复制进每个新 worktree，在项目根目录放一个 `.worktreeinclude` 文件，写法和 `.gitignore` 一样：

```text
.env
.env.local
config/secrets.json
```

Anycon 只复制这些文件，不执行任何脚本。

## 看分支状态

在 worktree 里工作的会话，输入框上方有一个分支标签：分支名、它的 base、比 base 领先和落后几个提交、有几个未提交的文件。点它会打开**改动**视图。

## 查看改动

把会话头部从**聊天**切到**改动**。手机屏幕较窄时，这个开关在 ⋯ 菜单里。视图里有：

- 一行状态：分支和 base、领先和落后的提交数、未提交的文件、冲突，上游和还没推送的提交，以及 PR 和它的检查结果，比如「PR #12 · 已打开」。PR 状态要机器上装了 `gh`。
- **对比**：**相对 base** 列出这条分支从 base 分出来以后改过的所有文件，提交了的和没提交的都算；**未提交**只列还没提交的。每个文件标着状态和 `+N −M`，点一下看 diff。

可以点**下载**保存仍然存在的文件。节点支持[文件夹预览](/zh/docs/preview/#打开-agent-写的-html-报告和其他文件)时，也可以点**以网页打开**查看 HTML 文件。视图会在每轮结束后自动刷新，也可以点**刷新**手动读取。

直接在项目目录里工作的会话也有**改动**视图，但只显示未提交的改动。

## 和 base 同步

base 有了新提交时，**同步 base** 会把它们合并进会话的分支。base 是 `origin/main` 这样的远端分支时，Anycon 会先 fetch。同步要求 worktree 里没有未提交的改动、agent 也没在跑。有未提交的改动就先点**让 agent 提交**。

合并遇到冲突会停在半路，并列出冲突文件。点**让 agent 解决**，让 agent 改好这些文件并完成合并；或者点**放弃合并**撤销这次合并。

## 提交、推送和开 PR

Anycon 负责建 worktree 和分支、在你点**同步 base** 时合并 base、清理时删掉 worktree。在普通会话里，由 agent 按会话权限提交、推送或开 PR。[流程运行](/zh/docs/flows/)也可以在自己的运行分支上提交检查点。

- **让 agent 提交**给 agent 发一条消息，让它提交当前的改动，并写一条概括改动的提交信息。
- **创建 PR**发一条消息，让它推送分支，并用 `gh pr create` 向 base 开一个 PR。

两者都会发送普通消息。agent 正忙时，按当前会话的[消息发送方式](/zh/docs/sessions/#干活时继续发消息)处理。

在 Claude Code 或[镜像 agent](/zh/docs/mirror/)的会话里，可以在**更多**里打开 **No push, no pull requests**，拦下常见的推送和 PR 命令。Claude Code 本机会话通过权限规则执行这一限制，镜像会话则由项目所在的节点检查它代 agent 执行的命令。这个选项按命令写法拦截，无法保证 agent 一定不会推送。

Codex 用 Workspace 模式时，在 worktree 里 `git commit` 会请求审批。这是正常的：仓库的 `.git` 目录在 worktree 外面。

## 清理

**归档**一个有 worktree 的会话时，Anycon 会问 worktree 怎么处理：

| 选项 | 结果 |
| --- | --- |
| **自动** | worktree 没有未提交的改动就删掉，有就保留。分支也会删掉，但前提是它没有自己的提交，也没有上游。 |
| **保留 worktree** | 文件夹和分支原样保留。 |
| **删除 worktree** | 删掉文件夹，丢弃未提交的改动。分支保留。 |

**删除**会话时问同样的问题，另外多一个**同时删除分支**。删掉分支会丢掉它上面的提交，除非它们已经合并或推送到了别处。

**取消归档**会按分支重建被删掉的 worktree，会话就能接着用。

保留下来的 worktree，以及会话已经删掉的 worktree，都列在**节点设置 → Workspace → Worktree** 里。会话归档之后就可以在那里删掉它们。机器上的 `gh` 登录了的话，**节点设置 → 限制**里的 **PR 关闭后自动归档**会在分支的 PR 合并或关闭后自动归档会话。

## 设置

下面几项在**节点设置 → 限制**的 **Worktree** 一节，对所有设备新开的会话生效：

| 设置 | 默认值 | 配置键 |
| --- | --- | --- |
| **新会话的工作位置** | **会话自己的 worktree** | `worktree.default` |
| **分支前缀** | `anycon` | `worktree.branch_prefix` |
| **PR 关闭后自动归档** | 关 | `worktree.auto_archive_on_pr_close` |

## 用 CLI 操作

| 要做的事 | 命令 |
| --- | --- |
| 在新 worktree 里开始 | `anycon new --project my-app --worktree --base origin/main "修一下登录后的跳转"` |
| 在项目目录里开始 | `anycon new --project my-app --here "更新 README"` |
| 列出改了的文件 | `anycon diff last --stat` |
| 打印完整 diff | `anycon diff last` |
| 和 base 同步 | `anycon sync last` |
| 放弃有冲突的合并 | `anycon sync last --abort` |
| 归档并保留 worktree | `anycon archive last --keep-worktree` |
| 删除会话，连同 worktree 和分支 | `anycon delete last --remove-worktree --delete-branch` |
| 列出或删掉留下的 worktree | `anycon worktrees`、`anycon worktrees remove <id>` |

`--branch <名字>` 指定分支名。`--worktree` 和 `--here` 都不给时，`anycon new` 按节点的**新会话的工作位置**来，开不了 worktree 就退回项目目录。见[使用 CLI](/zh/docs/cli/)。

## 接下来

- [会话与审批](/zh/docs/sessions/)：模型、权限模式，以及怎么回答请求。
- [dev server 预览](/zh/docs/preview/)：打开 agent 在 worktree 里跑起来的应用。
- [待处理与清单](/zh/docs/inbox-todos/)：把清单里的一项交给 agent，它会在自己的 worktree 里开工。

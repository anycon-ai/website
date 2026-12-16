---
title: 开始使用
description: 用 hub.anycon.ai 上的公共 hub，大约十分钟从零走到第一个 Anycon 会话。
---

Anycon 让你的 coding agent 在你离开电脑后继续干活。agent 跑在你自己的机器上；你在任何设备的浏览器里看进展、批准它的请求、交代下一件事，手机也一样。

这一页带你从零走到第一个会话。下面用 [hub.anycon.ai](https://hub.anycon.ai) 上的公共 hub，这是试用 Anycon 最快的办法。想全部自己来的话，先读[自建 hub](/zh/docs/self-host/)，再回到第 2 步。

跟着[完整教程](/zh/blog/anycon-from-zero/)在手机上修一个 bug，再让 Twin 每个工作日检查一次。

## 开始之前

需要三样东西：

- **一台跑 agent 的机器**。macOS、Linux 或 Windows 都行。选放着你的代码、工具和各种凭据的那台：家里的 Mac mini、工作站、服务器。想连上 agent 的时候，它得开着并且联网。
- **那台机器上装好并登录一个 coding agent**，比如 [Claude Code](https://claude.com/product/claude-code) 或 [Codex CLI](https://developers.openai.com/codex/cli)。Anycon 自己不带 agent，它运行的是你已经在用的那些，用的是你自己的订阅。完整的列表见 [Agent](/zh/docs/agents/)。
- **一个浏览器**。任何现代浏览器都行，电脑或手机上都可以。手机上什么都不用装。

不需要公网 IP、VPN，也不需要端口转发。原因见 [Anycon 是怎么工作的](/zh/docs/how-it-works/)。

## 1. 在 hub 上创建账号

打开 [hub.anycon.ai](https://hub.anycon.ai)，输入你的邮箱。hub 会发给你一个 6 位验证码，输入之后就登录了；第一次登录会自动创建账号。

账号下还没有连上任何机器，所以 hub 会打开一个引导页。上面是接下来几步要用的命令，还有一个输入短码的框。这个标签页先别关。

公共 hub 的免费套餐每个账号一个节点（一台运行 Anycon daemon 的机器）。

## 2. 安装 anycon

在跑 agent 的那台机器上安装 `anycon`。它既是后台服务（**daemon**），也是命令行工具。

| 平台 | 命令 |
| --- | --- |
| macOS、Linux | `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh \| sh` |
| Windows（PowerShell） | `irm https://github.com/anycon-ai/anycon/releases/latest/download/install.ps1 \| iex` |

macOS 和 Linux 上请用安装脚本：这样装的 daemon 能自己更新。也可以用 Homebrew 安装（`brew install anycon-ai/tap/anycon`），但之后要用 `brew upgrade anycon` 升级，daemon 不能自己更新。

确认它在 `PATH` 里：

```bash
anycon version
```

安装脚本把 `anycon` 装到 `~/.local/bin`。这个目录不在 `PATH` 里的话，脚本会打印要加进 shell 配置文件的那一行。Windows 上要新开一个终端，新的 `PATH` 才生效。支持的平台、安装位置和从源码构建见[安装 daemon](/zh/docs/install/)。

## 3. 设置节点

```bash
anycon init
```

`anycon init` 把这台机器设成一个节点。它会问三个问题，每个都附一句说明和一个默认值，直接按回车就是用默认值：

- **Hub**：这台机器连哪个 hub。默认是公共 hub `https://hub.anycon.ai`，也就是你刚才登录的那个。输入的地址无效的话，它会再问一次。
- **工作区**：放项目的文件夹，默认 `~/anycon`。它下面的每个一级文件夹都是一个项目，可以在浏览器里打开工作。文件夹不存在的话 Anycon 会创建。
- **节点名**：这台机器在 Web UI 里显示的名字，默认是机器的主机名。起一个在手机小屏幕上也认得出来的。

接着它列出你的选择让你确认，确认之前什么都不写。确认后它生成节点的配置和密钥。

然后它问要不要现在启动 daemon，并在以后每次登录系统时自动启动。选是。macOS 上是 launchd agent，Linux 上是 systemd 用户服务，Windows 上是计划任务，都不需要管理员权限。`init` 会等到 daemon 连上 hub。选否的话，以后可以用 `anycon service install` 做同样的事。

只想试几分钟的话，这一步选否，改在另一个终端里运行 `anycon daemon`，关掉那个终端它就停了。

## 4. 配对浏览器

最后 `init` 问要不要现在配对一个浏览器。选是。它会显示一个 16 位短码（比如 `7K3P-Q2MX-4FWD-H8RT`）和一个配对链接，然后最多等五分钟。回到浏览器，把短码填进**配对短码**输入框，点**配对**。

跳过了这个问题，或者短码过期了，在机器上运行下面的命令拿一个新的：

```bash
anycon pair
```

浏览器和你的机器连上时，你会看到连接图亮起来。接着 hub 会问两个问题（都可以跳过），然后打开这个节点：

- **给这台节点设一个口令？** 建议设。有了节点口令，换了新手机、用借来的电脑时，手边没有任何已配对设备也能解锁这台机器。
- **要开启通知吗？** 会话需要你批准、或者做完了的时候，浏览器可以提醒你，标签页关着也行。

两样以后都能改。短码是在你的机器上生成的，从不发给 hub。添加设备的其他办法见[配对浏览器和手机](/zh/docs/devices/)。

## 5. 开始第一个会话

打开这个节点。你看到的项目就是 `~/anycon` 下的文件夹。文件夹是空的话，点**新建项目**，建一个空项目或者克隆一个 Git 仓库。

打开一个项目，点**新会话**，选一个 agent，写下要做的事，比如「跑一下测试，哪里挂了就修哪里」。agent 一边干活，回复一边流式显示出来。

agent 想执行命令或者改文件时，会出现一张权限请求卡片。看清它要做什么，在它给的选项里选一个，比如只允许这一次，或者拒绝。所有已配对的设备上都会出现同一张卡片，手里拿着哪台就在哪台上回答。

模型、权限模式、附件，以及关掉标签页之后会怎样，见[会话与审批](/zh/docs/sessions/)。

## 6. 加上手机

在手机上打开 [hub.anycon.ai](https://hub.anycon.ai)。iPhone 或 iPad 上，先点「分享」，选「添加到主屏幕」，再从新出现的图标打开 Anycon：iOS 上只有主屏幕上的网页应用才收得到推送。

用同一个邮箱登录。你的账号下已经有节点了，所以 Anycon 会提示你解锁它。最省事的是**在已配对设备上批准**：第 4 步配对过的那个浏览器会收到一个请求，在那里批准，再把它显示的 6 位码输进手机。设了节点口令的话，也可以直接用口令。

人在那台机器旁边的话，也可以用手机相机扫二维码来配对，链接会在手机浏览器里打开。

```bash
anycon pair --qr
```

添加设备的所有办法见[配对浏览器和手机](/zh/docs/devices/)。

## 检查一切是否正常

在跑 agent 的机器上：

```bash
anycon doctor
anycon agents
```

`anycon doctor` 检查 daemon、和 hub 的连接以及各个 agent CLI。`anycon agents` 列出 daemon 找到了哪些 agent。缺了你以为装好的 agent，见 [Agent](/zh/docs/agents/)；其他问题见[故障排查](/zh/docs/troubleshooting/)。

## 接下来

- [Anycon 是怎么工作的](/zh/docs/how-it-works/)：daemon、hub、设备，以及哪些东西是加密的。
- [配对浏览器和手机](/zh/docs/devices/)：二维码、节点口令，以及在已有的设备上批准新设备。
- [Worktree 与改动](/zh/docs/worktrees/)：让几个 agent 在同一个仓库里各用各的分支干活。
- [待处理与清单](/zh/docs/inbox-todos/)：不用逐个打开会话，就能把等你的事处理完。
- [自建 hub](/zh/docs/self-host/)：准备好了就从公共 hub 搬走。
- [隐私与安全](/zh/docs/privacy/)：hub 看得到什么、你信任的是谁，什么时候该自建。

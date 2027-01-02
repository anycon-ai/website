---
title: 家里的 Mac mini 写代码，公司的 Linux 跑测试
description: 代码和测试环境在 Linux 上，Claude Code 却登录在家里的 Mac mini。你想用的，恰好是这两台机器各自最顺手的那一半。
order: 10
date: 2026-12-15
cover: /blog/two-machines-one-crew/cover.webp
coverAlt: 相隔很远的两张桌子，一道光连起 Mac mini 和 Linux 工作站
---

你在公司的 Linux 上跑测试，报「找不到文件」。家里的 Mac mini 上测试能过，常用的 Claude Code 也登录在那里。

**让每台机器干它最擅长的活，你就有了一支队伍。**

在 Anycon 里，你可以让 Mac 上的 Claude Code 查 Linux 项目里的代码，改完直接在 Linux 上跑那条失败的测试。Linux 上连 agent 都不用装。

假设你维护的开源工具里，有个文件叫 `Parser`，引用时写成了 `parser`。在 Mac 上跑得再顺，也回答不了你最关心的问题。把那个字母改成大写，原来报错的 Linux 这次能不能过？

## 项目在这边，agent 在那边

你在 Linux 上打开项目，新建会话。通过[镜像](/zh/docs/mirror/)，选 agent 的地方多出一个 Claude Code，旁边写着家里那台 Mac mini 的名字。

![Linux 项目的 agent 列表中，Claude Code 旁边带着 Mac mini 的名字和镜像标记](/blog/two-machines-one-crew/fig-1-zh.webp)
*在 Linux 项目里选带镜像标记的 Claude Code。它用的是 Mac mini 上的登录。*

这次会话算 Linux 这边的。读文件、改文件、跑测试，都由项目这边的机器执行。遇到按会话模式需要你批准的操作，也是这边问你。你说「再跑一遍」，跑的就是刚才让你挠头的那套环境。

Mac 负责跑 agent，用的也是 Mac 上的登录。会话读到的文件、命令输出和你的消息会进入那边的 agent 进程，经那边的登录发给模型提供方。

翻回刚才的报错，文件路径还是你在工位上看了一早上的那条。要是猜错了，问题出在测试用的配置，你也可以顺着这条路径往下查，省得先在两个目录之间来回对照，猜到底是哪边少了个文件。

你可以直接把刚才那条失败命令交给它。先在原目录里跑一遍，记下报错的文件名。改完再跑同一条命令。前后两次，用的是同一个项目、同一套工具。你要验证的差别，只有那个字母。

有时你想把整件事都交给另一台机器。假如你在 Linux 上整理清单，想让家里的机器替你核对另一个项目的文档，也可以单独建一条 Twin 连接。家里那台开放哪些项目、用哪个 agent，由它那边定。分身能把活派到那边，结果再带回来。

## 有时只想借它跑个测试

过些日子，你在 Mac 上给这个工具添了个解析器。这回写代码、改测试都在 Mac 上，你想在交活之前，让 Linux 也验一遍。

在自己的流程里留一步[检查](/zh/docs/mirror/)。从 Mac 开始流程时，给这一步选 Linux。前面几步照常在 Mac 上跑，轮到检查再交给工作站。

Mac 把这一步的提交传过去。Linux 在临时工作目录里跑自己定义好的同名检查命令，把结果和末尾那段输出送回来。假如 Mac 上的构建过了，Linux 那一步却没过，展开那一行。输出末尾那句「找不到文件」，旁边跟着的正是刚添的解析器的名字。你知道先看哪个字母了。

![流程运行中的检查步骤旁标着 Linux 工作站的名字](/blog/two-machines-one-crew/fig-2-zh.webp)
*这次从 Mac 开始流程。展开 Linux 上的检查，读命令输出的末尾。*

这次你拿回来的结果，比一句「本机测试通过」多了一个关键信息。看检查那一行，旁边写着机器名。你能确认，这份改动确实在出过问题的那套环境里跑过了。

比如接下来要发桌面版，打包工具在各自的机器上，你可以让同一份改动在 macOS 和 Windows 上各构建一遍。平时想把家里和公司的项目分开看，就用「空间」给机器分组。

挑两台手头的机器，按[自建文档](/zh/docs/self-host/)起一个 hub 容器。把示例域名换成你的。

```sh
docker run -d --name anycon-hub -p 127.0.0.1:8900:8900 -v anycon-data:/data -e ANYCON_PUBLIC_URL=https://hub.example.com ghcr.io/anycon-ai/hub:2027.1.0
```

把两台机器接到[同一个 hub](/zh/docs/spaces/)，配好对，从那个只在一边报错的项目开始。

[下一篇](/zh/blog/remote-development-without-a-vpn/)，你坐在高铁上，两台机器都不在手边，照样能从克隆仓库做到开 PR，不用 VPN。

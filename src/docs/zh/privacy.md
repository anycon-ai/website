---
title: 隐私与安全
description: 哪些东西留在你的机器上，hub 看得到什么，用 Web UI 时你信任的是谁，以及怎样按工作的敏感程度选一种用法。
---

这一页讲清楚哪些东西留在你的机器上、hub 看得到什么，以及做什么样的工作该选哪种用法。它概括了 Anycon 仓库里的[隐私模型](https://github.com/anycon-ai/anycon/blob/main/docs/privacy.zh-CN.md)，再加上一些实际的建议。仓库里的那份是完整、权威的版本。

## 简短版

- 会话历史存在**你的机器**（daemon）上，不在 hub。
- daemon 和每个客户端之间走 **Noise 端到端加密**。hub 看得到的是元数据：哪个设备连哪个设备、什么时候、多少字节，加上设备名、账号标识这类账号层信息。
- **Web UI 的代码由 hub 下发**。用 Web UI 就是信任那个 hub 的运营者。隐私敏感的场景请**自建 hub**，或者用 **CLI / SDK**（代码是你自己装的）。
- 开启[本地直连](/zh/docs/devices/#本地直连)后，浏览器和节点通过本机回环连接传输加密的会话数据。Web UI 代码、登录和设备列表仍由 hub 提供。
- 配对短码在 daemon 本地生成，不发给 hub。默认的 16 位短码即使面对恶意 hub 也扛得住离线穷举。
- **dev server 预览**跑在单独的域名上，经自己的 Noise 隧道到 daemon。hub 看得到有一个预览开着、流量多大，看不到页面内容。预览的加载代码同样由 hub 下发，和 Web UI 一样。
- **agent 经 Anycon 能做的事由护栏限制，不是隔离**。`anycon mcp`、清单、规则和 Twin 各自限制了 agent 能做什么（都不能批准权限请求），但有 shell 的 agent 绕得开其中大部分。
- **daemon 每天检查一次更新，除非你关掉**。发给 `anycon.ai` 的请求里只有版本、系统和架构，没有账号、设备或节点的标识。安装更新时从 GitHub 下载；自动安装默认关闭。

## 选一种用法

要信任谁，取决于你用哪个 hub，以及用什么客户端连它。

| 用法 | 你信任的是 | 适合 |
| --- | --- | --- |
| 公共 hub + Web UI | hub.anycon.ai 的运营者，因为 Web UI 的代码由这个 hub 下发 | 试用 Anycon，以及放在托管服务里你也不介意的工作 |
| 公共 hub + CLI 或 SDK | 你自己装的代码。hub 转发密文，看得到元数据 | 留在公共 hub 上做敏感的工作 |
| 自建 hub，任何客户端 | 你自己，加上跑 hub 的环境：服务器，以及终止 TLS 的反向代理 | 在浏览器和手机上做敏感的工作 |

可以先用公共 hub，以后再搬到自己的 hub 上，见[自建 hub](/zh/docs/self-host/)。

不管选哪种，agent 背后的模型提供方照样看得到 agent 发给它的内容。你机器上的 Claude Code 依然把提示发给它的模型提供方，Anycon 不改变这一点。

## hub 在你的账号里存了什么

hub 存的东西很少：

- 显示名；绑定了邮箱的话还有邮箱（或者 GitHub、Google 报告为已验证的邮箱）
- 关联了 GitHub 或 Google 账号的话，存提供方和它的稳定用户 ID，不存用户名、头像或访问令牌
- 你的设备列表，包括每台设备最近在线的时间，以及它最近一次连接所用 IP 地址的网段前缀（IPv4 的前 24 位、IPv6 的前 48 位，从不存完整地址）
- 登录之类的审计记录

可以在**账号设置 → 个人资料 → 删除账号…**里删掉账号。hub 会删掉上面这些记录，只留一条不带 IP 地址的删除记录。你的会话历史本来就不在 hub 上，删账号不会动它。

## hub 的管理员看得到什么、能做什么

你所用的 hub 的管理员看得到上面这些账号元数据（但看不到你设备的 IP 前缀）、你的账号最近什么时候在线、现在是否在线，以及 hub 的审计记录，其中登录记录带 IP 前缀和浏览器的 user agent。

管理员可以停用你的账号、修改它的配额、把它从浏览器里踢出、吊销它的设备，或者删掉它。管理员**不能**看会话内容，不能以你的身份登录，也不能改你的登录方式。

自建 hub 的话，这个管理员就是你自己。

## 浏览器里留着什么

Web UI 把设备密钥、token 和最近会话的缓存存在浏览器的存储里，没有加密。能使用这个浏览器配置文件的人，都能用到它们。

- **退出登录**只结束你在 hub 上的登录会话，设备密钥、token 和缓存都还留在电脑上。
- **退出并移除本设备**会在当前在线的每个节点上撤销这个浏览器，退出登录，并删除本地数据。
- **账号设置 → 本机存储 → 清空缓存**只删缓存的会话历史和附件，设备密钥还在。

> 在共用或借来的电脑上，请用**退出并移除本设备**，不要只是**退出登录**。在那样的电脑上用节点口令解锁时，别让浏览器保存口令。

## agent 和 Anycon 的护栏

Anycon 不是沙箱。agent 以你的用户身份运行，可以使用你的文件和凭据。开始[会话](/zh/docs/sessions/)或手动派发清单项前，先检查权限模式。节点允许时，危险模式也可能被预选。此时会显示警告，不再要求确认，agent 可能直接执行命令或修改文件。

Anycon 有几个功能能让 agent 自己多做一些事。它们各有限制，而且都不能批准权限请求：

- [`anycon mcp`](/zh/docs/mcp/) 让别的 agent 列出、搜索和操作你的会话。它没有批准或拒绝权限请求的工具。
- agent 可以往你的[清单](/zh/docs/inbox-todos/)里加事项，但不能修改或删除。它加的事项会标明是 agent 加的。
- agent 提议的[规则](/zh/docs/rules/)在你确认之前不起作用。
- [Twin](/zh/docs/twin/) 只在你允许的项目里开会话，而且总是打开 agent 的「不 push、不开 PR」选项。

这些都是 Anycon 自己接口上的护栏。能执行 shell 命令的 agent 绕得开其中大部分，比如直接运行 `anycon`。Twin 和规则提炼会把清单事项和会话片段发给你配置的判断后端，只有你配置了才会发。
查看[流程的执行权限](/zh/docs/flows/)和[镜像与远程检查会传输的内容](/zh/docs/mirror/)。

## 预览和 HTML 报告

dev server 预览经它自己的端到端加密隧道到你的机器，用的是和 Web UI 不同的域名。默认情况下 daemon 只转发 agent 会话打开的端口。同一条隧道也用来打开 agent 在项目里写的 HTML 报告。报告里的脚本能读项目里的其他文件并发到别处，和一个开发中的应用一样，所以只打开你有理由信任的报告。见 [dev server 预览](/zh/docs/preview/)。

## 每天一次的更新检查

daemon 每天向 `https://anycon.ai/releases.json` 问一次有没有新版本，有的话在 `anycon doctor` 和节点设置里提示。检查本身不下载任何东西；安装更新是另一步，见下文。

请求里只有一个 `User-Agent`，带版本、系统和架构。anycon.ai 的服务器和它前面的网络服务商看得到请求的 IP 地址和时间。项目把这些请求记在访问日志里最多 30 天，用来按国家、版本和平台统计活跃的 daemon，之后只留计数。

关掉它：

```bash
anycon config set update.check false
```

或者在 daemon 的环境里设 `ANYCON_UPDATE_CHECK=0`。已配对的设备不能远程把它重新打开。

### 安装更新

只有 macOS 和 Linux 上用安装脚本装的 daemon 会自己安装更新。自动安装默认关闭。下面几种情况 daemon 才会下载发布文件：打开了 `update.auto` 且检查发现了新版本；你在机器上运行 `anycon update`；已配对的设备选了**立即更新**（除非你在机器上把 `update.remote` 设成 `false`）。daemon 没在跑时，由 `anycon update` 自己下载。

- 发布文件从 GitHub 下载。GitHub 和它的下载主机看得到请求的 IP 地址、时间和请求的版本。
- 安装前，daemon 用编译进程序的信任根离线校验发布的构建来源证明，不联系 Sigstore 的透明日志，也不在线刷新信任根。校验信任的是 Anycon 仓库的发布工作流（以及能改它或推版本标签的人）、GitHub Actions 和 Sigstore 的 public-good 实例。
- anycon.ai 被入侵的话，可以压住更新，或者报一个不存在的版本，让 daemon 去尝试下载。它没法让 daemon 安装校验不通过、或者不比当前版本新的东西。打开了 `update.auto` 时，它能让节点安装一个真实存在、校验通过且更新的正式版本。
- 已配对的设备被入侵的话，在 `update.remote` 开着时，可以触发安装节点已经知道的最新正式版本。它改不了 `update.auto`、`update.remote` 和 `update.check`，这些只能在机器上改。另外，已配对的设备也能开会话，让 agent 以节点用户的身份执行命令。

## 报告安全问题

请不要开公开的 issue。通过 GitHub 私密报告（[Anycon 仓库](https://github.com/anycon-ai/anycon/security)里的 **Security → Report a vulnerability**），或者发邮件到 security@anycon.ai。[安全策略](https://github.com/anycon-ai/anycon/blob/main/SECURITY.md)写了范围和已知的限制。

hub.anycon.ai 上的公共 hub 适用它的[隐私政策](/zh/privacy/)和[服务条款](/zh/terms/)。

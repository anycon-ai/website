---
title: 登录与账号
description: 决定谁能用你的 hub，开启邮箱、GitHub 和 Google 登录，邀请别人或开放注册，在管理页里管理账号。
---

这一页写给运营 hub 的人：谁能有账号、怎么登录，以及作为 hub 的管理员，你能对账号做什么。还没搭 hub 的话，先看[自建 hub](/zh/docs/self-host/)。

这里的设置都是 hub 容器的环境变量。改了之后，按[修改设置](/zh/docs/self-host/#修改设置)里说的重建容器。

## single 模式和 multi 模式

hub 有两种模式，用 `ANYCON_MODE` 设置：

| | `single`（默认） | `multi` |
| --- | --- | --- |
| 谁能有账号 | 你，以及你邀请的人 | 任何注册的人 |
| 登录 | 访问 token；配了的话还有邮箱、GitHub、Google | 邮箱、GitHub、Google。没有访问 token |
| 管理员 | 搭建时创建的账号，加上你设为管理员的人 | `ANYCON_ADMIN_EMAILS` 里的邮箱，加上被设为管理员的人 |
| 配额 | 没有 | 按账号 |

`single` 适合给自己、家人或者一个小团队用。`multi` 是公共 hub 用的配置。每个账号有自己的节点和设备；任何账号，包括管理员的，都看不到别的账号的会话。

已有的 hub 可以从 `single` 切到 `multi`，也能切回来，账号和设备都保留。`multi` 里访问 token 和邀请都不再能用，所以切换之前，先给你的管理员账号绑定一个邮箱或关联 GitHub、Google 账号，并把这个邮箱写进 `ANYCON_ADMIN_EMAILS`。

## 登录方式

Anycon 没有密码。登录页上只显示你配置了的方式。

| 方式 | 模式 | 需要 | 在局域网地址上 |
| --- | --- | --- | --- |
| 访问 token | `single` | 什么都不需要 | 能用 |
| 邮箱验证码 | 两种都有 | 一个 SMTP 服务 | 能用 |
| GitHub | 两种都有 | 一个 GitHub OAuth 应用 | 只在公网地址上 |
| Google | 两种都有 | 一个 Google OAuth 客户端 | 只在公网地址上 |

### 访问 token

hub 第一次启动时打印的管理员 token 登录的是管理员账号。`single` hub 上的任何账号都可以在**账号设置 → 登录方式 → 访问 token → 新建 token** 里再建 token。每个 token 只显示一次，用来在新的浏览器上登录这个账号。

管理员 token 丢了的话，把 `ANYCON_ADMIN_TOKEN` 设成一个新的长随机串（比如用 `openssl rand -hex 32` 生成），然后重建容器。旧的 token 随即失效。

### 邮箱验证码

把 hub 接到一个 SMTP 服务上。大多数事务邮件服务都提供 SMTP。

| 变量 | 例子 |
| --- | --- |
| `ANYCON_SMTP_URL` | `smtps://user:pass@smtp.example.com:465`（TLS）或 `smtp://user:pass@smtp.example.com:587`（STARTTLS）。用户名和密码里的特殊字符要百分号编码（`@` 写成 `%40`）。 |
| `ANYCON_EMAIL_FROM` | `Anycon <noreply@example.com>`。配了 SMTP 就必填，要用邮件服务商允许的发件地址。 |

之后登录页上会出现**邮箱**输入框。输入邮箱，点**发送验证码**，再填邮件里的 6 位验证码，10 分钟内有效。`single` 的 hub 只给已经绑定了邮箱的账号发码（见[绑定邮箱或其他登录方式](#绑定邮箱或其他登录方式)），所以没人能用邮箱注册。`multi` 的 hub 上，新邮箱第一次验证通过就会创建账号。

配了 SMTP，大家还能通过邮件收通知。收不到邮件时，看 hub 日志里的警告，再看**管理 → 系统**，那里显示最近一次发信是成功还是失败。

### GitHub 和 Google

GitHub：打开 GitHub 的 **Settings → Developer settings → OAuth Apps**，新建一个 OAuth 应用：

1. **Homepage URL**：`https://hub.example.com`
2. **Authorization callback URL**：`https://hub.example.com/auth/callback/github`
3. 复制 Client ID，生成一个 client secret，两个都设到 hub 上。

Google：在 Google Cloud 控制台新建一个类型为 **Web application** 的 OAuth 客户端：

1. **Authorized redirect URI**：`https://hub.example.com/auth/callback/google`
2. 复制客户端 ID 和 secret，两个都设到 hub 上。
3. 把 OAuth 同意屏幕的发布状态设为 **In production**。测试状态下 Google 最多只允许 100 个用户，而且每 7 天要重新授权一次。hub 只请求 `openid email profile` 这几个基础权限。

| 变量 | 值 |
| --- | --- |
| `ANYCON_OAUTH_GITHUB_CLIENT_ID`、`ANYCON_OAUTH_GITHUB_CLIENT_SECRET` | 来自 GitHub OAuth 应用。要么都设，要么都不设。 |
| `ANYCON_OAUTH_GOOGLE_CLIENT_ID`、`ANYCON_OAUTH_GOOGLE_CLIENT_SECRET` | 来自 Google OAuth 客户端。要么都设，要么都不设。 |

之后登录页上会出现**使用 GitHub 继续**或**使用 Google 继续**。有几点要知道：

- 这两个按钮只在 `ANYCON_PUBLIC_URL` 那个地址上能用，而且反代要把原始的 `Host` 头传给 hub。在局域网地址上它们是禁用的。
- 登录时按提供方的用户 ID 找账号。第一次登录时，提供方声明已验证的邮箱会拿去和账号的邮箱比对；没验证过的邮箱从来不用。
- 什么都对不上时，`multi` 的 hub 会创建账号，`single` 的 hub 要有邀请。
- hub 只存提供方和提供方的用户 ID，不存用户名、头像和 access token。

## 邀请别人

`single` 的 hub 上，新来的人要有邀请。

1. 打开**管理 → 邀请 → 新建邀请**。可以写个**备注**，选好**有效期**（1 天、7 天或 30 天），点**创建邀请**。
2. 复制链接。它只显示这一次，只能给一个人用。
3. 发给对方。对方打开后会看到「你被邀请加入这个 hub。」，点**接受邀请**，或者**使用 GitHub 继续**、**使用 Google 继续**。

点按钮接受邀请的人，暂时还没法在别的浏览器上登录。请他马上加一种登录方式：访问 token、绑定的邮箱，或者关联的 GitHub、Google 账号。没用过的邀请，点旁边的**撤销**就能作废。

## 绑定邮箱或其他登录方式

每个人自己管理自己的登录方式：

- **邮箱**：**账号设置 → 个人资料 → 绑定邮箱**。填邮箱，点**发送验证码**，再填验证码，点**验证**。
- **GitHub 或 Google**：在 hub 的公网地址上打开**账号设置 → 登录方式 → 已关联的账号 → 关联**。提供方那边邮箱没验证过的账号，就用这个办法加上。

账号的最后一种登录方式删不掉。管理员不能给任何人添加、修改或删除登录方式。

## 开放注册：multi 模式

最小的 `multi` hub 至少要有一种登录方式和一个管理员邮箱：

```bash
docker run -d --name anycon-hub \
  --restart unless-stopped \
  -p 127.0.0.1:8900:8900 \
  -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.example.com \
  -e ANYCON_MODE=multi \
  -e ANYCON_ADMIN_EMAILS=you@example.com \
  -e ANYCON_SMTP_URL=smtps://user:pass@smtp.example.com:465 \
  -e 'ANYCON_EMAIL_FROM=Anycon <noreply@example.com>' \
  ghcr.io/anycon-ai/hub:latest
```

用管理员邮箱登录：第一次登录会创建你的账号，它就是管理员。既没配 SMTP 也没配 OAuth 的话，hub 拒绝启动，因为谁都登录不进来。

| 变量 | 默认 | 作用 |
| --- | --- | --- |
| `ANYCON_ADMIN_EMAILS` | 空 | 逗号分隔的邮箱，这些邮箱的账号是管理员。去掉一个邮箱再重启，它就不再是管理员。 |
| `ANYCON_QUOTA_DEVICES` | `10` | 每个账号的设备数，包括节点。 |
| `ANYCON_QUOTA_DAEMONS` | `2` | 每个账号的节点数。0.6.3 及更早版本的默认值是 `3`。 |
| `ANYCON_QUOTA_CONNECTIONS` | `10` | 每个账号同时在线的设备数。 |
| `ANYCON_QUOTA_DAILY_PAIRINGS` | `20` | 每个账号滚动 24 小时内的配对和接入次数。 |
| `ANYCON_TERMS_URL`、`ANYCON_PRIVACY_URL` | 空 | 服务条款和隐私政策的 HTTPS 链接。登录页上会显示「继续即表示你同意服务条款，并已阅读隐私政策」。 |
| `ANYCON_SUPPORT_EMAIL` | 空 | 大家写信找你的地址。显示在**帮助与反馈**里，账号被停用或额度用完时的提示也指向它。 |

每个人在**账号设置 → 配额**里看得到自己的用量。到了上限，新的配对或连接会被拒绝，已有的照常。

开放注册之后，你就成了别人要信任的运营者：Web UI 的代码由你的 hub 下发。配好服务条款、隐私政策和联系邮箱。`multi` 的 hub 上，[预览域名](/zh/docs/self-host/#dev-server-预览预览域名)必须和 hub 不在同一个域名下。

## 管理控制台

从侧栏的账号菜单里打开**管理**，或者直接访问 `https://hub.example.com/admin`。

| 栏目 | 内容 |
| --- | --- |
| **概览** | 此刻在线的账号、节点和设备，以及账号总数。 |
| **账号** | 全部账号。可以按名字、邮箱或 ID 搜索，按状态、管理员、单独配额、是否在线过滤。 |
| **审计** | 登录，账号的创建、停用和删除，设备的添加和吊销，以及管理员的操作。保留 90 天。 |
| **系统** | 数据库、SMTP、推送、GitHub 和 Google 的状态，启动以来的计数，客户端版本，以及 30 天内的趋势。 |
| **邀请** | 邀请链接（只有 `single`）。 |

打开一个账号，可以看它的**概况**、**设备**、**配额**（只有 `multi`）和**活动**。在这里可以：

- **设为管理员**或**取消管理员**。由 `ANYCON_ADMIN_EMAILS` 指定的管理员只能改配置来取消。
- **停用**账号。对方立即退出登录，设备立即断开。设备仍然是配对的，点**恢复**之后自己会重新连上。可以写一条只有管理员看得到的备注。要停用一个管理员，先取消他的管理员身份。
- **退出全部浏览器**。设备照常在线。
- **吊销**一台设备。它要重新配对才能用。吊销的是节点的话，那台机器上的项目和会话历史不受影响。
- 单独设置这个账号的**配额**（`multi`）。调低不会断开任何东西，只拦新的设备和连接。
- **删除**账号。无法撤销。

管理页只显示元数据。管理员看不到会话内容，也不能以别人的身份登录。管理员具体看得到什么，见[隐私与安全](/zh/docs/privacy/)。

## 删除账号

删自己的账号：打开**账号设置 → 个人资料 → 删除账号…**，点**删除我的账号**确认。需要在最近 10 分钟内登录过；不是的话，先点**重新登录**。`single` 的 hub 搭建时创建的那个管理员账号不能删。

删别人的账号：在**管理 → 账号**里打开那个账号，点**删除**。

删除会把这个账号的设备、配对、登录方式、通知设置和审计记录从 hub 上删掉，只留一条没有 IP 地址的删除记录，它的连接也立即断开。会话历史在各个节点上，不受影响。想让节点接到别的账号或别的 hub，要重新配对。

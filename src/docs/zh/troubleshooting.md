---
title: 故障排查
description: 用 anycon doctor 和 daemon 的日志找出问题在哪，再按你看到的现象查原因和解决办法。
---

出了问题，跑 agent 的那台机器通常知道原因。先在那台机器上运行 `anycon doctor`，再在下面找你遇到的现象。引号里的文字就是你在 Web UI 或终端里看到的提示。

## 先跑一遍 anycon doctor

在跑 agent 的机器上：

```bash
anycon doctor
```

它逐项检查。每行开头是 `ok` 或 `FAIL`，接着是检查项的名字和结果；没通过的项下面有一行 `fix:`，告诉你该怎么做。最后一行是 `all checks passed`，或者有几项没通过，这时命令的退出码不为 0。节选一段大概是这样：

```text
ok   config             /Users/me/.anycon/config.toml is valid
ok   hub                https://hub.anycon.ai/healthz -> 200, connected
ok   agent:claude-code  Claude Code 2.1.333 ready (12 models) at /Users/me/.local/bin/claude
FAIL sleep              the machine sleeps after 10 min; it cannot receive messages while asleep
     fix: sudo pmset -a sleep 0   (or enable "Wake for network access")

1 check(s) failed
```

| 检查项 | 检查什么 |
| --- | --- |
| `config` | `config.toml` 存在并且合法。 |
| `keys` | 节点的密钥存在，并且只有你能读。 |
| `hub` | hub 有响应，以及 daemon 有没有连上它。 |
| `device_token` | hub 认这个节点。 |
| `daemon` | daemon 正在运行。 |
| `workspace` | 每个 workspace 目录都存在并且可写。 |
| `agent:<id>` | 每个 agent 都装好了、版本够新、已经登录。 |
| `login_shell_path` | 这些 agent 在登录 shell 的 `PATH` 里。 |
| `service` | 服务已经安装。 |
| `sleep` | macOS 上，机器会不会睡眠。 |
| `enroll_password` | 有没有设节点口令，口令解锁有没有被锁定。 |
| `clock` | 机器的时钟和 hub 相差不到一分钟。 |
| `blobs` | 附件，以及磁盘是否还剩至少 1 GiB。 |
| `update` | 有没有新版本。这一项永远不算失败。 |

如果你给[规则](/zh/docs/rules/)或 [Twin](/zh/docs/twin/) 配了判断后端，还有一行 `judge` 检查它，有问题时显示 `warn`。

daemon 没在运行时 `anycon doctor` 照样能用，它会自己检查能查的那些项。

## 看看服务和日志

```bash
anycon service status
```

显示服务有没有安装、在不在运行，后面跟着最近几行日志。

```bash
anycon logs
anycon logs -f
```

`anycon logs` 显示 daemon 日志的最后 200 行，加 `-f` 会继续输出新的行。日志文件在 `~/.anycon/logs/`，每天一个（`daemon.log.2026-12-01`），保留 7 天。

- **macOS**：launchd 还会在同一个目录里写 `launchd.err.log`。daemon 一启动就停的话，看看这个文件。
- **Linux**：同样的早期输出在 journal 里：`journalctl --user -u anycon`。
- **Windows**：日志在 `%USERPROFILE%\.anycon\logs\`。

在已配对的设备上，**节点设置 → 关于 → 查看日志**可以看日志的末尾，可能带有会话文字的行已经去掉了。

复现问题时想看更详细的日志，就调高日志级别，之后再改回 `info`：

```bash
anycon config set log.level debug
```

daemon 不会把你的对话写进日志，但日志里可能有路径、项目名和 agent 的报错文字。分享之前先看一遍。

## 安装和启动

### 提示找不到 anycon 命令

先新开一个终端。安装程序改了 `PATH`，已经开着的终端看不到这个改动。

安装脚本把 `anycon` 装到 `~/.local/bin`。这个目录不在 `PATH` 里的话，脚本会打印要加进 shell 配置文件的那一行。macOS 默认的 shell 是 zsh：

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
```

Windows 上，安装程序会把 `%LOCALAPPDATA%\Programs\anycon\bin` 加进用户的 `PATH`，新开一个 PowerShell 窗口就行。见[安装 daemon](/zh/docs/install/)。

### daemon 没在运行

命令提示 *the daemon is not running … start it with `anycon service start` or `anycon daemon`*，或者 `anycon doctor` 的 `daemon` 一项没通过。

1. 运行 `anycon service status`。说服务没安装，就运行 `anycon service install`；说已经停了，就运行 `anycon service start`。
2. daemon 起来之后又停了的话，看日志的最后几行（见上面）。常见的原因：
   - `config.toml` 里有错。`anycon doctor` 的 `config` 一项会指出来，用 `anycon config edit` 改好。
   - *… is not initialized; run `anycon init` first*：daemon 找的是另一个数据目录。确认 `ANYCON_HOME` 和运行 `anycon init` 时一样。
   - *another anycon daemon is already running*：你还在某个终端里运行了 `anycon daemon`。用 `Ctrl+C` 停掉它，让服务来跑。
   - 数据是更新的版本写的，见[下一节](#降级之后-daemon-起不来)。

### 降级之后 daemon 起不来

日志里是这样一行：

```text
the data in … was written by a newer version of anycon (database migration … is unknown to this version); use the newer version, or restore the backup taken before the upgrade
```

新版本可能会升级 daemon 的数据库，旧版本读不了升级后的数据。0.4 之前的版本提示的是 *migration … was previously applied but is missing in the resolved migrations*。

要么重新装回新版本；要么运行 `anycon service stop`，把升级前备份的 `~/.anycon/` 放回去，再运行 `anycon service start`。备份之后节点上发生的事都会丢。怎么安全地升级见[安装 daemon](/zh/docs/install/#升级)。

### 注销之后 daemon 就停了

Linux 上，systemd 用户服务会在你注销后停掉，除非给你的用户开了 lingering。开一次就行：

```bash
loginctl enable-linger $USER
```

Windows 上，服务是一个在你登录时启动的计划任务，所以要有人登录着这台机器，daemon 才会运行。

## 节点离线

### Web UI 显示节点离线

看到**未连接 hub** 或**连接中**，先检查浏览器所在设备的网络。此时浏览器还无法判断节点是否在线。可以点重连横幅里的**立即重试**。

hub 报告**节点离线**时，会话里会提示「节点离线，新消息会留在本机，等它回来再发送。」你这时发的消息会留在设备上，节点回来后再发出去。

1. 确认机器开着、没睡着、联着网。
2. 在机器上运行 `anycon service status`，看 daemon 在不在运行。
3. 运行 `anycon doctor`，看 `hub` 和 `device_token` 两行：
   - `hub` 没通过：机器连不上 hub。检查网络和防火墙（daemon 只需要出站 HTTPS），以及 `anycon config get hub.url` 显示的地址。
   - `device_token` 没通过，并提示 *the device may have been revoked*：这个节点已经从你的账号里移除了，Web UI 上会显示「这台节点已从账号移除」。见[重新设置节点](#重新设置节点)。

### 重新设置节点

节点从账号里移除了，或者你想从头来过，就给它换新密钥，再配对一次。参数和第一次一样：

```bash
anycon init --force --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service restart
anycon pair
```

> `anycon init --force` 会生成新密钥，并重写一份新的 `config.toml`。所有和这个节点配对过的设备都要重新配对，你改过的设置也要重新设。项目和会话历史都还在。

### Mac 睡着了

机器睡着就没法回应，节点会显示离线，直到它醒来；醒来后 daemon 会自己重连。睡眠开着时，`anycon doctor` 的 `sleep` 一项不通过。

想让 Mac 全天候可用，就在**系统设置**里关掉自动睡眠，或者运行：

```bash
sudo pmset -a sleep 0
```

打开网络唤醒（Wake for network access）也有帮助。笔记本合上盖子同样会睡眠。

## 工作区所在的磁盘不可用

看到「the disk is not responding」或工作区根目录不可用的提示时，先到**节点设置 → Workspace** 核对路径。在机器上重新接好磁盘或挂载到原来的路径，再运行 `anycon doctor` 检查。项目会在几秒内自动恢复。只有改了工作区路径配置才需要重启。

你仍能用其他磁盘上的项目，或新建[临时会话](/zh/docs/projects/#临时会话)。用备用目录创建的临时会话不能直接转为项目。

## Agent

### agent 不见了或者显示未安装

1. 装好 agent 之后马上再查一次：`anycon agents --refresh`，或者在**节点设置 → Agent** 里点**重新检测**。
2. 看 `anycon agents` 给它打印的 `issue:` 和 `hint:` 两行。
3. agent 在终端里能用、在 Anycon 里不行，是服务用的 `PATH` 不一样，见[服务用的不是终端里的 PATH](/zh/docs/agents/#服务用的不是终端里的-path)。
4. 显示**已禁用**的话，把它打开：`anycon config set agents.<id>.enabled true`。

OpenCode、Goose 这类 ACP agent 要等命令装好之后才会出现。Anycon 从不替你下载 agent。

### agent 没登录

agent 显示**未登录**，或者会话结束时提示「agent 还没有登录，或凭证被拒绝。请到节点设置里查看它的状态。」

在机器上、用 daemon 运行时的同一个用户登录：Claude Code 运行 `claude`，Codex 运行 `codex login`，Antigravity CLI 运行 `agy`。然后运行 `anycon agents --refresh`。

### 换了 Claude 账号后无法续接会话

在节点上重新登录原来的 Claude 账号，再重试。只有在你愿意把整段对话（包括 Claude 读过的文件）交给当前登录的账号时，才点**用现在的账号继续**。

### agent 版本过低

agent 显示**版本过低**。Anycon 要求 Claude Code 2.1.0 及以上、`codex-cli` 0.157.0 及以上。

```bash
claude update
npm i -g @openai/codex@latest
```

升级后还显示旧版本，多半是装了两份。`anycon agents` 的 `path:` 一行显示 daemon 用的是哪一份。

### 会话因为 agent 没响应而中止

这一轮以 *agent did not respond within 2 minutes* 结束：在启动超时之内，agent 一点输出都没有。对话很长时更容易出现，因为模型开始回答要更久。

再发一次。如果总是这样，就在**节点设置 → Agent** 里调大这个 agent 的启动超时，或者运行 `anycon config set agents.<id>.start_timeout 5m`，见 [Agent](/zh/docs/agents/#启动超时)。agent 一直不回应的话，在机器的终端里试试它，再看看 `anycon logs`。

### 少了某个权限模式

节点可以禁用 `bypassPermissions`、`full_access` 等危险模式。要重新允许，可以在**节点设置 → 限制**里打开**允许危险权限模式**，用节点口令确认，也可以在机器上运行下面的命令。

```bash
anycon config set permissions.allow_dangerous_modes true
```

## 配对和解锁

### 短码过期了

「这个短码不存在或已过期，请在机器上重新运行 anycon pair。」短码 5 分钟内有效，只能用一次。在同一个节点上又开始一次配对（`anycon pair` 或**添加设备**），之前的短码也会作废。运行 `anycon pair`，用新的短码。

如果提示「短码不对或已过期，请检查后重试。」，也检查一下有没有输错。连字符和大小写都不影响。

### 尝试次数过多

「尝试次数过多，请等一分钟再试。」hub 限制了试短码的速度。等一分钟，再运行一次 `anycon pair`。

### 账号到了上限

「你的账号已达到上限：设备数、节点数或今天的配对次数用完了。」公共 hub 的免费套餐每个账号两个节点，每天的配对次数也有限制。**账号设置 → 配额**里能看到是哪一项满了。

- **设备数**：在**账号设置 → 设备**里移除不再用的设备。
- **节点数**：换机器时，先在**节点设置 → 关于**里点**移除节点**，移除旧的那个。节点离线时也能移除。
- **每天的配对次数**：按最近 24 小时计算，每一次尝试满 24 小时后就空出一个名额。

### 节点没有响应

「节点没有及时响应，请确认它的 daemon 正在运行。」配对时节点必须在线。在机器上看看 `anycon service status` 和 `anycon doctor`，再运行一次 `anycon pair`。

### 节点的密钥变了

「此节点的密钥已变化，先在设置里移除它，再重新配对。」节点被重新设置过（比如运行了 `anycon init --force`），换了新密钥。你的浏览器还留着旧的，不会悄悄替换：密钥变了也可能意味着有人在冒充这个节点。

如果确实是你重新设置了节点，先移除旧的记录：打开这个节点，点**忘记这个节点**，或者在**节点设置 → 关于**里点**移除节点**。然后重新配对。别的电脑上的 CLI 要先运行 `anycon disconnect <node>`，再重新连接。

如果节点上显示「这台节点不再认识此设备」，说明它被重装了，或者这个浏览器被吊销了。点**重新解锁**或**重新配对**。

### 口令解锁被锁定了

「这台节点的口令解锁已被锁定（连续输错 10 次）。」连续输错 3 次之后，每次再试都要等更久；连续错 10 次，节点就不再接受口令。

1. 如果是你自己输错的，在机器上重新启用口令解锁：

   ```bash
   anycon passwd --enable
   ```

   它会先列出最近几次失败的时间和设备自报的名字，确认之后才解锁。在已配对的设备上，可以改到**节点设置 → 接入**里操作。

2. 如果不是你，就换一个新口令，这同样会解除锁定。完整的尝试记录在 `anycon audit` 里。

   ```bash
   anycon passwd
   ```

`anycon passwd --status` 显示当前的状态。

## 收不到通知

确认这个浏览器开了通知；iOS 上还要确认你是从主屏幕上的图标打开 Anycon 的。默认情况下，只有没有任何设备正在看那个会话时，一轮结束才会通知你。各平台的设置步骤见[通知](/zh/docs/notifications/)。

## 报告 bug 或安全问题

**bug 和功能建议**请提到 [GitHub Issues](https://github.com/anycon-ai/anycon/issues)。附上 `anycon version` 和 `anycon doctor` 的输出，以及出问题前后的日志。Issues 是公开的，先把私人信息去掉：会话内容、token、密钥、不想公开的路径。Web UI 的**帮助与反馈**里列出了你的账号 ID、hub 和网页的版本，方便复制；如果 hub 的运营者配置了联系邮箱，账号问题也可以从那里写信。

**安全问题**不要提到公开的 issue 里。请通过 GitHub 私下报告（[Anycon 仓库](https://github.com/anycon-ai/anycon/security)的 **Security → Report a vulnerability**），或者发邮件到 security@anycon.ai。之后的流程见[安全政策](https://github.com/anycon-ai/anycon/blob/main/SECURITY.md)。

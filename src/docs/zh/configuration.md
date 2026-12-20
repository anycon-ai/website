---
title: 配置
description: daemon 把文件放在哪里，怎么用 anycon config 改设置，哪些设置马上生效，它读哪些环境变量，以及每天一次的更新检查。
---

daemon 用默认设置就能正常工作，这一页你可能一直用不上。想改某个设置、找某个文件，或者关掉每天一次的更新检查时，再来这里。

## 文件放在哪里

daemon 的所有东西都在一个目录里：macOS 和 Linux 上是 `~/.anycon/`，Windows 上是 `%USERPROFILE%\.anycon\`。

```text
~/.anycon/
├── config.toml          这一页讲的设置
├── daemon.db            会话历史、清单、规则和审计日志
├── blobs/               附件
├── keys/                节点的私钥，以及它连 hub 用的 token
├── peers.json           和这个节点配对的设备
├── logs/                daemon 的日志，每天一个文件
├── update-check.json    上一次更新检查的结果
├── update-install.json  daemon 上一次安装更新的进度
├── client/              这台机器的 CLI 连别的节点时用的密钥
└── daemon.sock          anycon 命令找到 daemon 的通道
```

Windows 上没有 `daemon.sock`，命令改走命名管道。

你的项目不在这个目录里，而是在运行 `anycon init` 时选的 workspace 里，默认是 `~/anycon`。

> 会话历史只存在这个目录里，hub 上没有，所以要备份它。也要把它当私密文件看待：`keys/` 里是节点的私钥，`daemon.db` 里是明文的对话。备份和搬迁会话历史用的 `anycon export` 见[使用 CLI](/zh/docs/cli/)。

### 换一个目录

想把数据放到别处（比如更大的磁盘），设置 `ANYCON_HOME`。要在 `anycon init` 和 `anycon service install` 之前设好，并且写进 shell 配置文件一直保留，之后的 `anycon` 命令才能找到同一个 daemon：

```bash
export ANYCON_HOME=/Volumes/data/anycon
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service install
```

服务会记住安装时用的目录。

## 修改设置

设置都在 `config.toml` 里。每个设置有一个用点分隔的名字：先是段名，再是键名，比如 `sessions.max_concurrent`。

```bash
anycon config get sessions.max_concurrent
anycon config set sessions.max_concurrent 4
```

- `get` 显示当前生效的值，包括默认值和环境变量设的值。
- `set` 写入之前先检查整个文件，保留你写的注释，并告诉你改动是否已经生效。值按 TOML 解析：数字、`true` 和 `false`，以及 `'["~/code"]'` 这样的列表；其余的按文本保存。

想自己编辑文件：

```bash
anycon config edit
```

它用 `$EDITOR` 打开 `config.toml`，关掉编辑器后检查一遍。`anycon config path` 显示文件在哪里。

不管用哪种方式改，daemon 都会在一秒内发现文件变了。文件里有错的话，daemon 继续用之前的设置并在日志里记下错误，下次启动时则会起不来，直到你改好为止。`anycon doctor` 会告诉你哪里错了。

### 在 Web UI 里改

打开左栏顶部的节点菜单，点**管理节点**，再点机器名旁边的**设置**。**节点设置 → 限制**列出了可以在任何已配对设备上改的设置，比如同时运行几个会话、没人回答的审批多久后拒绝。改了马上生效。

已配对的设备可以关掉危险权限模式、开发服务器预览或 Twin。要从设备上重新打开，或在**节点设置 → Workspace → 可以关联的目录**里添加路径，都需要节点口令。工作区根目录、hub 地址和 agent 命令只能在机器上改。[远程检查](/zh/docs/mirror/)也只能在机器上开启。

每个 agent 自己的设置在**节点设置 → Agent** 里，见 [Agent](/zh/docs/agents/)。

### 需要重启的设置

大多数设置保存后马上生效。主要的例外是下面这些，只在 daemon 启动时读取：

- `hub.url` 和 `hub.name`
- `workspace.root` 和 `workspace.extra_roots`
- Claude Code、Codex 和 Antigravity CLI 的 `command` 和 `env`，以及 `agents.env`。`agents.acp.` 下面的都马上生效。
- `log.retention_days`

改这些时，`anycon config set` 会显示 *saved; this key needs a daemon restart to take effect*。重启 daemon：

```bash
anycon service restart
```

## 设置一览

下面是最可能用到的设置。时长写成 `30s`、`20m`、`2h` 这样。

| 设置 | 默认值 | 作用 |
| --- | --- | --- |
| `hub.url` | `anycon init` 时设定 | 这个节点连哪个 hub。要重启。 |
| `hub.name` | 机器名 | 节点在 Web UI 里显示的名字。要重启。 |
| `hub.group` | 空 | 这个节点属于哪个[空间](/zh/docs/spaces/)。 |
| `workspace.root` | `~/anycon` | 放项目的主目录。要重启。 |
| `workspace.extra_roots` | `[]` | 另外几个目录，它们的子文件夹同样是项目，比如 `'["/Volumes/work/projects"]'`。要重启。见[项目](/zh/docs/projects/)。 |
| `workspace.link_roots` | `["~"]` | 可以把哪些范围里的已有目录关联为项目。`[]` 表示不允许关联。 |
| `workspace.trash_retention_days` | `30` | 已删除的项目在回收站里保留几天。`0` 表示不自动清理。 |
| `workspace.scratch_retention_days` | `7` | 已结束的临时会话的文件保留几天。`0` 表示不自动清理。 |
| `sessions.max_concurrent` | `6` | 同时最多几个会话在跑。其余的排队。 |
| `sessions.idle_timeout` | `20m` | 空闲的 agent 进程保留多久。`0` 表示一直保留。 |
| `sessions.max_attachment_bytes` | `10MiB` | 单个附件的上限。 |
| `sessions.history_retention` | `forever` | 也可以写成 `90d` 这样的时长，超过的旧会话会被删掉。 |
| `permissions.allow_dangerous_modes` | `true` | 能不能选 agent 不问就动手的模式。 |
| `permissions.request_timeout` | `0` | 权限请求多久没人回答就自动拒绝。`0` 表示一直等。 |
| `agents.<id>.enabled` | `true` | 打开或关掉一个 agent。ACP agent 是 `agents.acp.<id>.enabled`。 |
| `agents.<id>.command` | 常用的命令 | 运行哪个程序，比如写完整路径。除 ACP agent 外要重启。 |
| `agents.<id>.start_timeout` | `2m` | 会话等 agent 第一段输出的时间，10 秒到 1 小时。 |
| `worktree.default` | `worktree` | git 项目里的新会话是在自己的 [worktree](/zh/docs/worktrees/) 里开始，还是直接在项目目录里（`local`）。 |
| `worktree.branch_prefix` | `anycon` | 新 worktree 的分支名是 `anycon/<名字>`。 |
| `enroll.approval` | `true` | 允许同一账号的新设备用扫码或接入码加入。见[配对浏览器和手机](/zh/docs/devices/)。 |
| `enroll.password` | `true` | 设了节点口令时，允许新设备用口令加入。 |
| `preview.enabled` | `true` | 允许 [dev server 预览](/zh/docs/preview/)。设为 `false` 也会断开已经打开的预览。 |
| `preview.allow_ports` | `[]` | 不是会话打开的、也允许预览的端口，比如 `'[3000]'`。 |
| `notify.turn_finished` | `when_unwatched` | 一轮结束时什么情况下通知你：`always`、`when_unwatched` 或 `never`。见[通知](/zh/docs/notifications/)。 |
| `update.check` | `true` | [每天一次的更新检查](#每天一次的更新检查)。 |
| `update.auto` | `false` | 每日检查发现新版本时自己安装。只对[能自己更新的安装](/zh/docs/install/#升级)有效。 |
| `update.remote` | `true` | 允许已配对的设备在节点设置里用**立即更新**开始更新。 |
| `log.level` | `info` | 日志的详细程度：`error`、`warn`、`info`、`debug` 或 `trace`。 |
| `log.retention_days` | `7` | 日志保留几天。旧文件在 daemon 启动时清理。要重启。 |

规则、判断后端和 Twin 的设置分别见[规则](/zh/docs/rules/)和 [Twin](/zh/docs/twin/)。`anycon init` 生成的 `config.toml` 里还有更多设置和注释，全部设置的说明见 [daemon 规格](https://github.com/anycon-ai/anycon/blob/main/docs/spec/daemon.md)。

## 环境变量

| 变量 | 作用 |
| --- | --- |
| `ANYCON_HOME` | 数据目录，代替 `~/.anycon`。 |
| `ANYCON_UPDATE_CHECK` | `0` 关掉更新检查，`1` 打开。优先于 `config.toml`。 |
| `ANYCON_LOG` | 这次运行的日志级别，比如 `debug`。优先于 `log.level`。 |
| `ANYCON_<段>__<键>` | 覆盖任何一个设置，各部分之间用两个下划线：`ANYCON_SESSIONS__MAX_CONCURRENT=2`。列表按 TOML 写。键名里带连字符的（比如 `agents.claude-code.*`）不能这样设。 |
| `NO_COLOR` | CLI 输出不带颜色。 |

daemon 从它自己的进程环境里读这些变量，比如你在终端或容器里运行 `anycon daemon` 的时候。作为服务运行时，它看不到你在 shell 配置文件里 export 的变量；只有 `ANYCON_HOME` 例外，`anycon service install` 会把它记下来。服务的话请改用 `anycon config set`。agent 则不同，它们拿到的是你登录 shell 的环境，见 [Agent](/zh/docs/agents/#服务用的不是终端里的-path)。被环境变量覆盖的设置在 Web UI 里是只读的。

## 每天一次的更新检查

daemon 启动几分钟后，以及之后大约每天一次，会问 `https://anycon.ai/releases.json` 有没有新版本。有的话，你会在 `anycon doctor`、**节点设置 → 关于**的**更新**一栏，以及 daemon 的日志里看到。检查只提示新版本，只有打开了 `update.auto`，daemon 才会自己安装。怎么升级、哪些安装能自己更新，见[安装 daemon](/zh/docs/install/#升级)。

请求里只有一个 `User-Agent`，写着版本、系统和架构，比如 `anycon/0.6.3 (macos; aarch64)`；没有账号、设备或节点的标识，也没有会话内容。anycon.ai 的服务器和它前面的网络服务商看得到请求的 IP 地址和时间。项目把这些请求记在访问日志里最多 30 天，用来按国家、版本和平台统计活跃的 daemon 数量，之后只保留计数。

只有 daemon 定期发这个请求。你运行 `anycon update` 而 daemon 没在跑时，它也会发同样的请求。`anycon` 的其他命令、`anycon mcp` 和 SDK 都不联系 anycon.ai。检查失败也不影响别的功能。

关掉它：

```bash
anycon config set update.check false
```

马上生效。也可以在 daemon 的环境里设 `ANYCON_UPDATE_CHECK=0`。已配对的设备不能远程修改 `update.check`、`update.auto` 和 `update.remote`，它们只能在机器上改。详见[隐私与安全](/zh/docs/privacy/#每天一次的更新检查)和[隐私政策](/zh/privacy/)。

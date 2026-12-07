---
title: 安装 daemon
description: 在跑 agent 的机器上安装 anycon，接到 hub 上，作为服务运行，并保持更新。
nav: 安装
---

daemon 是 Anycon 跑在 agent 所在机器上的那一部分。这一页讲怎么安装它、接到 hub 上、让它一直跑着、升级和卸载。照着[开始使用](/zh/docs/)做过的话，基本的步骤你已经做完了，需要细节时再回来看。

daemon 和命令行工具是同一个程序 `anycon`，每台机器装一次。

## 支持的平台

| 系统 | 要求 |
| --- | --- |
| macOS | Apple 芯片或 Intel |
| Linux | x86_64 或 arm64，glibc 2.35 及以上（Ubuntu 22.04、Debian 12 及更新） |
| Windows | x64，Windows 10 1809 或 Windows Server 2019 及以上。Windows on Arm 用 x64 版。 |

其他平台（比如用 musl 或更老 glibc 的 Linux）请[从源码构建](#从源码构建)。

## 安装

### 安装脚本（macOS、Linux，推荐）

```bash
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
```

脚本会校验下载文件的 SHA-256，把 `anycon` 装到 `~/.local/bin`，不需要 `sudo`。这个目录不在 `PATH` 里的话，脚本会提示，并打印要加进 shell 配置文件的那一行。

只有这样装的 daemon 能[自己更新](#升级)：脚本会在程序旁边放一个小的标记文件 `.anycon-install`，daemon 只替换带这个标记的程序。

要装指定版本或装到别的目录，把环境变量设在管道里 `sh` 的那一侧：

```bash
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | ANYCON_VERSION=0.4.6 ANYCON_INSTALL_DIR=/opt/anycon/bin sh
```

### Homebrew（macOS、Linux）

```bash
brew install anycon-ai/tap/anycon
```

这样装的由 Homebrew 管理，用 `brew upgrade anycon` 升级，daemon 不能自己更新。

### Windows（PowerShell）

```powershell
irm https://github.com/anycon-ai/anycon/releases/latest/download/install.ps1 | iex
```

它会校验 SHA-256，装到 `%LOCALAPPDATA%\Programs\anycon\bin`，并把这个目录加进用户的 `PATH`，不需要管理员权限。装完新开一个终端，新的 `PATH` 才生效。要装指定版本，先运行 `$env:ANYCON_VERSION = '0.4.6'`。Windows 上 daemon 不能自己更新，升级时再运行一遍同样的命令。

### 从源码构建

需要当前稳定版的 Rust 工具链。在 [Anycon 仓库](https://github.com/anycon-ai/anycon)的克隆里：

```bash
cargo install --path crates/cli --locked
```

Windows 上还要装服务用的小启动器，让 daemon 不带控制台窗口运行：

```powershell
cargo install --path crates/windows-launcher --locked
```

从源码构建的不能自己更新。升级时更新克隆，再运行一遍同样的命令。

### 确认装好了

```bash
anycon version
```

每个 [GitHub Release](https://github.com/anycon-ai/anycon/releases) 都附带各平台的压缩包、`SHA256SUMS` 文件和构建来源证明，可以用 `gh attestation verify <文件> --repo anycon-ai/anycon` 校验。

## 接到 hub 上

`anycon init` 把这台机器设成一个节点：

```bash
anycon init
```

在终端里运行时，它逐项询问，每项附一句说明和一个默认值，按回车就是用默认值：

1. **Hub**：这个节点连哪个 hub。默认是公共 hub `https://hub.anycon.ai`。用自己运营的 hub 的话，输入它的地址。地址无效时会再问一次。
2. **工作区**：放项目的文件夹，默认 `~/anycon`。它下面的每个一级文件夹都会显示成一个项目。文件夹不存在会自动创建。
3. **节点名**：节点在 Web UI 里显示的名字，默认是机器的主机名。

接着它列出你的选择，确认之后才写入配置和密钥。然后它问要不要现在启动 daemon 并在每次登录时自动启动（和 [`anycon service install`](#作为服务运行推荐) 一样），并等 daemon 连上 hub。最后它问要不要配对一个浏览器：显示短码和配对链接并等待，和 `anycon pair` 一样。这两步都可以选否，之后再运行对应的命令。

选项会跳过对应的问题：

| 选项 | 作用 |
| --- | --- |
| `--hub` | 这个节点连哪个 hub：公共 hub 填 `https://hub.anycon.ai`，自建的填你的 hub 地址。 |
| `--workspace` | 放项目的文件夹，默认 `~/anycon`。它下面的每个一级文件夹都会显示成一个项目。 |
| `--name` | 节点在 Web UI 里显示的名字，默认是机器的主机名。 |
| `--yes`、`-y` | 什么都不问，也什么都不启动。工作区和节点名用默认值；不给 `--hub` 就不配置 hub。 |
| `--force` | 在已经初始化过的机器上重新初始化。 |

比如 `anycon init --hub https://hub.example.com` 只问工作区和节点名，然后问要不要启动 daemon、要不要配对。`--hub`、`--workspace`、`--name` 三个都给了的话，`init` 什么都不问，也什么都不启动。输入不是终端时，`init` 的行为和带了 `--yes` 一样。

交互式的 `anycon init` 后面不要在同一段里接着粘贴别的命令：终端会把它们当成回答喂给它。写脚本，或者想一次粘贴全部命令的话，把每个值都给上并加 `--yes`，再分别用各自的命令启动 daemon 和配对：

```bash
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service install
anycon pair
```

配置、密钥和会话历史都放在 `~/.anycon/`（Windows 上是 `%USERPROFILE%\.anycon\`）。想换个目录就设 `ANYCON_HOME`。见[配置](/zh/docs/configuration/)。

> `anycon init --force` 会生成新的密钥，并把 `config.toml` 恢复成默认值，和这个节点配对过的所有设备都会失效，需要重新配对。把节点换到另一个 hub 时才用它（步骤见[从公共 hub 搬过来](/zh/docs/self-host/#从公共-hub-搬过来)），不要拿它改小错误。只改某一项设置请用 `anycon config set`。

想把项目放在不止一个地方（比如外接硬盘上），见[项目](/zh/docs/projects/)。

## 运行 daemon

`anycon init` 在设置的最后会问要不要把 daemon 作为服务启动。当时选了否，或者用的是 `--yes`，就用下面的命令。

### 作为服务运行（推荐）

```bash
anycon service install
```

它把 daemon 注册成当前用户的服务并马上启动，以后每次登录系统都会自动启动。

| 系统 | 服务 |
| --- | --- |
| macOS | launchd agent |
| Linux | systemd 用户服务 |
| Windows | 名为 `anycon` 的计划任务，登录时启动，没有控制台窗口 |

这些都不需要管理员权限。管理服务：

```bash
anycon service status
anycon service restart
anycon service stop
anycon service start
anycon service uninstall
```

`anycon service status` 显示 daemon 是否在跑，以及最近几行日志。`anycon logs` 显示更多日志，`anycon logs -f` 持续跟踪。日志文件在 `~/.anycon/logs/`，每天一个，保留七天。

Linux 上，除非给你的用户开了 lingering，systemd 用户服务会在你退出登录后停掉。经 SSH 连上去的服务器，运行一次：

```bash
loginctl enable-linger $USER
```

### 在前台运行

```bash
anycon daemon
```

daemon 在当前终端里运行、日志也打在这里，直到你按 `Ctrl+C` 或关掉终端。适合临时试一下，或者盯着日志看。

### 别让机器睡着

机器从睡眠中醒来后 daemon 会自己重连，但睡着的时候它没法响应。想让一台 Mac 全天候连得上，在**系统设置**里关掉自动睡眠。睡眠开着的话 `anycon doctor` 会提醒你。

## 确认一切正常

```bash
anycon doctor
```

`anycon doctor` 逐项检查，哪一项不通过就给出修复办法：配置和密钥、hub 是否连得上、daemon 是否在跑、workspace 文件夹、每个 agent 以及它是否登录、服务、睡眠设置，以及有没有新版本。有检查不通过时退出码不为 0。在 Web UI 里，节点设置的**关于**标签显示它的版本，以及有没有新版本。

接下来配对一台设备（如果在 `anycon init` 里还没配对）：运行 `anycon pair`，在浏览器里输入短码。见[配对浏览器和手机](/zh/docs/devices/)。

## 升级

daemon 每天检查一次有没有新版本。有的话，`anycon doctor`、Web UI 的节点设置和 daemon 日志里都会提示。检查时发送了什么、怎么关掉，见[隐私与安全](/zh/docs/privacy/#每天一次的更新检查)。

怎么升级取决于你当初怎么装的 `anycon`。

### 用安装脚本装的（macOS、Linux）

daemon 可以自己安装更新。下面几种方式都能开始：

- 在机器上运行：

  ```bash
  anycon update
  ```

  它检查最新版本，请你确认后安装。`anycon update --check` 只显示有没有新版本，`-y` 跳过确认。
- 在 Web UI 里打开节点设置，进入**关于**标签，选**立即更新**。已配对的设备可以这样安装每日检查发现的那个版本。不想让设备这样做，在机器上运行 `anycon config set update.remote false`。
- 在机器上打开自动安装。它默认是关的：

  ```bash
  anycon config set update.auto true
  ```

  之后每日检查发现新版本时，daemon 会自己安装。这需要更新检查是开着的。

daemon 从 GitHub 下载发布文件，安装之前先离线校验它的构建来源证明。它会等到没有会话在运行或在等你回应、也没有 agent 后台任务时才重启；`anycon update --now` 不等。新版本没能启动并达到健康状态的话，daemon 会放回旧程序，用升级前做的快照恢复数据库，再启动旧版本。那次失败启动期间写进数据库的内容会丢失。这样回滚过的版本只能在机器上用 `anycon update` 重试。`anycon doctor` 和节点设置会显示进度，以及回滚的原因。

如果你是用别的方式装的独立程序，比如把发布的压缩包解到一个你有写权限的目录里，它还没有标记。下次有新版本时，在机器上运行 `anycon update` 并确认。这次更新启动成功后，daemon 会写上标记，以后就能自己更新了。

daemon 以 root 运行，或者 `anycon` 所在的目录只读时，不能自己更新。请用安装它的那个用户运行 daemon，或者手动升级。

### 用 Homebrew 装的、Windows 上的、从源码构建的

1. 备份 `~/.anycon/`。新版本可能会升级 daemon 的数据库，旧版本在升级过的数据上拒绝启动。想退回旧版本，只能恢复这份备份。
2. 用当初安装的方式装新版本：`brew upgrade anycon`，在 Windows 上重新运行安装命令，或者从源码重新构建。
3. 重启服务，让新的程序接手：

   ```bash
   anycon service restart
   ```

想把 Homebrew 装的换成安装脚本装的，让它能自己更新：

```bash
brew uninstall anycon
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"    # ~/.local/bin 还不在 PATH 里的话
anycon service install    # 让服务指向新的程序
```

`~/.anycon/` 里的配置、密钥和会话历史都不受影响。

自建 hub 的话，先升级 hub，再升级各个节点。见[备份与升级](/zh/docs/hub-operations/)。

## 卸载

1. 停止并移除服务：

   ```bash
   anycon service uninstall
   ```

2. 删除程序：删掉 `~/.local/bin` 里的 `anycon` 和它旁边的标记文件 `.anycon-install`；用 Homebrew 装的就运行 `brew uninstall anycon`。Windows 上删掉 `%LOCALAPPDATA%\Programs\anycon` 文件夹。
3. 如果节点的数据也不要了，删掉 `~/.anycon/`。会话历史只存在这台机器上，删了就彻底没了。
4. 把节点从账号里移除：在 Web UI 里打开这个节点的设置，选**移除节点**。hub 不再为它转发连接，并删掉它的所有配对。

---
title: 备份与升级
description: 自建 hub 和每个节点要备份什么，怎么安全地升级，怎么盯着健康状态、带宽和日志。
---

这一页讲运营一个小 hub 的日常：备份、升级、确认它运行正常。例子沿用[自建 hub](/zh/docs/self-host/)里 `docker run` 的部署方式。更深入的内容见[部署指南](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md)。

## 要备份什么

hub 上没有会话历史，只有元数据；会话都在各个节点上。所以要备份两处：

| 什么 | 在哪 | 为什么重要 |
| --- | --- | --- |
| hub 的数据库 | hub 的 `/data` 卷里的 `hub.db`，或者你的 Postgres 库 | 账号、设备、配对、邀请、审计记录。丢了的话，所有设备都要重新配对。 |
| 推送密钥 | `/data/vapid.json` | 丢了的话，所有浏览器都要重新开启通知。 |
| 管理员 token | `/data/admin-token`（`single` 模式，除非你设了 `ANYCON_ADMIN_TOKEN`） | 用来登录管理员账号。 |
| 每个节点的数据目录 | 每台机器上的 `~/.anycon/`（Windows 上是 `%USERPROFILE%\.anycon`） | 会话历史、附件、清单、规则，节点的密钥、设置和已配对的设备。 |

备份里有机密：管理员 token、节点的私钥，还有明文的会话内容。要像保管密码一样保管它们。

## 备份 hub

hub 的数据在 WAL 模式的 SQLite 里，所以先把 hub 停一下，再复制整个卷：

```bash
docker stop anycon-hub
docker run --rm -v anycon-data:/data -v "$PWD":/backup alpine tar czf /backup/anycon-hub-$(date +%F).tgz -C /data .
docker start anycon-hub
```

设备几秒钟内会自己重新连上。用 Compose 的话，卷名前面会带上项目名，比如 `myhub_anycon-data`，用 `docker volume ls` 能看到。

恢复时，先停掉 hub，替换卷里的内容，再把属主改回 hub 运行时用的用户：

```bash
docker stop anycon-hub
docker run --rm -v anycon-data:/data -v "$PWD":/backup alpine sh -c "rm -rf /data/* && tar xzf /backup/anycon-hub-2026-12-01.tgz -C /data && chown -R 65532:65532 /data"
docker start anycon-hub
```

如果用定时任务备份，要确保失败时你能发现，比如让任务成功后 ping 一个心跳监控地址。

### 用 Postgres 的话

个人或小团队的 hub 用 SQLite 就够了。也可以改设 `ANYCON_DATABASE_URL=postgres://user:password@host:5432/dbname`，比如想用托管的数据库；仓库里有一份[带 Postgres 的 compose 文件](https://github.com/anycon-ai/anycon/blob/main/docker/compose.postgres.yml)。在 SQLite 和 Postgres 之间切换等于换一个空库：账号不会带过去，所有设备都要重新配对。用了 Postgres，也照样只能跑一个 hub 容器。

数据库用 `pg_dump` 备份，不用停 hub；`/data` 卷要另外备份，因为推送密钥和管理员 token 不在数据库里。用上面那份 compose 文件时：

```bash
docker exec anycon-postgres pg_dump -U anycon -Fc anycon > anycon-$(date +%F).dump
```

恢复时，先停掉 hub，再用 `pg_restore` 导入。具体命令见[部署指南](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md)。

## 备份节点

停掉 daemon，复制它的数据目录，再启动。macOS 和 Linux 上：

```bash
anycon service stop
tar czf ~/anycon-node-$(date +%F).tgz -C ~ .anycon
anycon service start
```

`~/.anycon/` 里有什么：

| 路径 | 内容 |
| --- | --- |
| `config.toml` | daemon 的设置。 |
| `daemon.db` | 会话历史、清单、规则和节点的审计记录。 |
| `blobs/` | 图片附件。 |
| `keys/` | 节点的私钥，以及 hub 签发的设备 token。 |
| `peers.json` | 已配对设备的公钥。 |
| `logs/` | daemon 的日志，保留 7 天。 |

只想把会话历史带到另一台机器上，用 `anycon export` 和 `anycon import`。导出的文件里不含密钥和已配对的设备。见[使用 CLI](/zh/docs/cli/)。

## 升级

先升级 hub，再升级节点。两边的版本号各编各的，不能互相比较：hub 和 Web UI 是 `2027.1.0` 这种，daemon 和 CLI 是 `0.6.8` 这种。每版 [hub 的发布说明](https://github.com/anycon-ai/anycon/releases)会写明它支持哪些版本的 `anycon`。hub 2027.1.0 支持 `anycon` 0.5.1 及更新的版本。

Anycon 还在 0.x 阶段，每次升级前先读一遍 [hub 的更新日志](https://github.com/anycon-ai/anycon/blob/main/CHANGELOG-hub.md)和 [anycon 的更新日志](https://github.com/anycon-ai/anycon/blob/main/CHANGELOG.md)。拿不准的时候，两边都升到最新版。

节点设置和 `anycon doctor` 里的新版本提示只针对 `anycon`。想知道 hub 什么时候有新版，可以在 GitHub 上关注[仓库](https://github.com/anycon-ai/anycon)的发布。

### 1. 备份

按上面的做法，备份 hub 和每个节点。数据库的变更只往前走：没有这些备份，升级就撤不回来。

### 2. 升级 hub

拉取新版本，删掉容器，用同样的参数和新的标签重新创建。`docker restart` 用的还是旧镜像。

```bash
docker pull ghcr.io/anycon-ai/hub:2027.1.0
docker stop anycon-hub
docker rm anycon-hub
docker run -d --name anycon-hub \
  --restart unless-stopped \
  -p 127.0.0.1:8900:8900 \
  -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.example.com \
  ghcr.io/anycon-ai/hub:2027.1.0
```

用 Compose 的话，改掉 `compose.yml` 里的标签，运行 `docker compose pull` 和 `docker compose up -d`。hub 启动时会自动升级数据库。确认一下它报的版本：

```bash
curl https://hub.example.com/healthz
```

重启会让所有人断开几秒钟。设备和浏览器会自己重新连上；进行中的配对会失败，要重新发起。重启之前可以在**管理 → 概览**里看看此刻有多少人在线。

### 3. 升级每个节点

用安装脚本装的节点，daemon 可以自己更新。在机器上运行下面的命令，或者在 Web UI 的节点设置里选**立即更新**：

```bash
anycon update
anycon doctor
```

daemon 等空闲时换上新版本，新版本启动不了就退回旧版本。见[安装 daemon](/zh/docs/install/#升级)。

用 Homebrew 装的、Windows 上的、从源码构建的节点，按当初安装的方式升级程序，然后重启 daemon，让它换上新版本：

```bash
brew upgrade anycon      # 或者在 Windows 上重新运行安装命令，或从源码重新构建
anycon service restart
anycon doctor
```

打开了自动安装（`update.auto`）的节点，每日检查一发现新版本就会安装，可能早于你升级 hub。想保证顺序，连自建 hub 的节点就别开 `update.auto`，等 hub 升级完再运行 `anycon update`。

### 退回旧版本

新版本升级过的数据，旧版本会拒绝启动。报错里会说数据 *was written by a newer version of anycon*，并指出它不认识的那个数据库迁移。要降级，就恢复升级之前的备份，再运行旧版本。升级之后新增的东西，比如新的会话、设备和设置改动，都会丢失。

## 健康检查与监控

| 检查 | 期望 | 说明什么 |
| --- | --- | --- |
| `https://hub.example.com/healthz` | `200` | hub 在运行，反代和证书正常。响应里带版本号。 |
| `https://hub.example.com/readyz` | `200` | 数据库可用。 |
| `https://aaaaaaaaaaaaaaaaaaaaaaaaaa.<预览域名>/__anycon/config.json` | `200` | 开了预览才需要：泛域名解析、证书和路由都正常。 |
| 证书到期时间 | 还剩 14 天以上 | 证书由反代或服务商自动续期的话可以省掉。 |

这些检查要从另一台机器上发起，比如免费的在线监控服务。放在 hub 自己那台服务器上的监控，会跟着它一起挂掉。镜像还自带 Docker 健康检查，`docker ps` 里能看到容器是否 healthy。

小 hub 用不着一整套指标系统。**管理 → 系统**里有数据库、SMTP、推送、GitHub 和 Google 的状态，启动以来的计数，在线客户端的版本，以及 24 小时、7 天、30 天的趋势。已经在跑 Prometheus 的话，把 `ANYCON_METRICS_TOKEN` 设成一个至少 16 个字符的随机串，带上 `Authorization: Bearer <token>` 抓取 `/metrics`。里面只有计数，没有账号、设备和 IP 的标签。

## 带宽

会话流量全部经 hub 转发（是密文），所以服务器发出去的量和收到的差不多，再加上 Web UI 的文件和预览流量。小云服务器上，最先碰到的上限通常是出方向带宽。粗略换算：1 Mbps 约等于每分钟 7.2 MiB，而且是所有人共用。

- **在反代上开压缩。** Web UI 第一次打开要传将近 1 MB，hub 自己不压缩响应。Caddy 里这样写：

  ```text
  hub.example.com {
      encode zstd gzip
      reverse_proxy 127.0.0.1:8900
  }
  ```

- **量一量。** 宿主机上的 `vnstat` 能看每 5 分钟或每天的流量；`docker stats --no-stream` 显示容器启动以来的总量。
- **按你的线路设上限。** 超出上限时，消息会等一等再发，不会丢；预览会暂停，不影响会话。

| 变量 | 默认 | 限制什么 |
| --- | --- | --- |
| `ANYCON_RATE_CLIENT_BYTES_PER_MIN` | `10485760`（10 MiB） | 每条浏览器、CLI 或 SDK 连接每分钟收进来的字节数。 |
| `ANYCON_RATE_DAEMON_BYTES_PER_MIN` | `104857600`（100 MiB） | 每个节点的连接每分钟收进来的字节数。 |
| `ANYCON_PREVIEW_BYTES_PER_MIN` | `536870912`（512 MiB） | 每个账号每分钟的预览流量，两个方向合计。3 Mbps 的服务器上，设成 `10485760` 左右比较合适。 |
| `ANYCON_PREVIEW_MAX_CONNECTIONS` | `16` | 每个账号同时在线的预览连接数。 |

## 日志

用 `docker logs anycon-hub` 看 hub 的日志。只看最近一小时的问题：

```bash
docker logs --since 1h anycon-hub 2>&1 | grep -E 'WARN|ERROR'
```

日志里从来没有会话内容、token 和完整的邮箱地址。排查问题时可以设 `ANYCON_LOG=debug`，查完再改回默认的 `info`。

Docker 默认不轮转日志，时间长了会写满磁盘。给 `docker run` 加上 `--log-opt max-size=10m --log-opt max-file=5`，或者在 Compose 里写：

```yaml
services:
  hub:
    logging:
      driver: json-file
      options: { max-size: "10m", max-file: "5" }
```

在每个节点上，daemon 把日志写在 `~/.anycon/logs/`，`anycon doctor` 会检查和 hub 的连接。常见问题见[故障排查](/zh/docs/troubleshooting/)。

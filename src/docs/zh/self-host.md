---
title: 自建 hub
description: 用 Docker 和一个带 TLS 的反向代理在自己的服务器上跑 Anycon hub，把机器接上去，从公共 hub 搬过来。
---

hub 是你的机器和各个设备共同连接的中继。这一页在你自己控制的服务器上搭一个 hub，套上 HTTPS，再把第一台机器接上去。已经有服务器和域名的话，大约半小时。

## 为什么自建

- **只需要信任你自己。** Web UI 的代码由 hub 下发。用公共 hub 的 Web UI，就要信任它的运营者；用自己的 hub，代码来自你自己跑的 hub，经过你自己控制的反代。
- **没有节点数限制。** 自建 hub 默认没有配额，想接多少台机器、多少个设备都行。
- **账号的元数据留在你手里。** hub 只看到元数据（哪个设备和哪个设备通信、什么时候、多少字节），自建时这些元数据也在你自己的服务器上。

会话历史从来不在 hub 上，自建的和公共的都一样。几种用法的对比见[隐私与安全](/zh/docs/privacy/)。

## 需要准备什么

- **一台装了 Docker 的服务器。** 一台小 VPS 就够，家里一台常开的机器也行。镜像支持 `linux/amd64` 和 `linux/arm64`。
- **一个指向这台服务器的域名**，比如 `hub.example.com`。
- **一个带 TLS、支持 WebSocket 的反向代理。** hub 容器只在 8900 端口上提供明文 HTTP，不管证书。这一页用 Caddy，它会自己申请证书。

只跑一个 hub 容器。路由表和限速计数都在 hub 的内存里，开几份挂在负载均衡后面是不行的。

## 1. 启动 hub

```bash
docker run -d --name anycon-hub \
  --restart unless-stopped \
  -p 127.0.0.1:8900:8900 \
  -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.example.com \
  ghcr.io/anycon-ai/hub:latest
```

- `-p 127.0.0.1:8900:8900`：端口只对本机开放。反代连得到，公网连不到。
- `-v anycon-data:/data`：数据库、管理员 token 和推送通知的密钥都放在这个 Docker 卷里。
- `ANYCON_PUBLIC_URL`：大家要打开的 HTTPS 地址，不带路径。hub 的 cookie、Origin 校验，以及 GitHub、Google 登录的回调地址都靠它。

## 2. 拿到管理员 token

```bash
docker logs anycon-hub
```

第一次启动时，你会看到：

```text
anycon-hub 2027.1.0 listening on 0.0.0.0:8900
mode: single
first run — admin token (also saved to /data/admin-token):
  7f3a9c…
open https://hub.example.com and paste it to log in
```

把 token 复制下来。拿着它就能以 hub 管理员的身份登录，所以要像密码一样保管。它同时存在卷里的 `/data/admin-token`。如果容器没起来、直接退出了，日志开头是 `configuration error:`，后面会说是哪个设置要改。

## 3. 前面加一层反向代理

给 `hub.example.com` 加一条 DNS 记录指向这台服务器（`A` 记录，有 IPv6 再加一条 `AAAA`），并确认 80 和 443 端口是开着的。在服务器上装好 Caddy，把下面的内容写进 `/etc/caddy/Caddyfile`：

```text
hub.example.com {
    reverse_proxy 127.0.0.1:8900
}
```

然后重新加载：

```bash
sudo systemctl reload caddy
```

Caddy 会给这个域名申请证书，WebSocket 也直接放行。检查一下 hub 在 HTTPS 上能不能访问：

```bash
curl https://hub.example.com/healthz
```

应该返回 `{"status":"ok","version":"2027.1.0"}`。不管用哪种反代，都要支持 WebSocket 升级，并把原始的 `Host` 头传给 hub。nginx、Traefik 和 Cloudflare Tunnel 的配置见[部署指南](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md)。hub 放在家里时用隧道很方便，不用开任何端口。

> **反代也是信任链的一环。** Web UI 的代码从 hub 出来，经过你的反代到浏览器，谁终止 TLS，谁就改得了它。让 TLS 终止在你自己控制的反代上；不要让它往页面里注入脚本（统计代码、页面优化一类的功能）；不要去掉或覆盖 hub 发的安全头，尤其是 `Content-Security-Policy`。

## 4. 登录

打开 `https://hub.example.com`，把 token 粘进**访问 token**，点**登录**。之后这个浏览器会一直保持登录。账号下还没有接上任何机器，所以 hub 会打开引导页，下一步要用的命令已经填好了。

想让别人也能用，或者用邮箱、GitHub 登录，见[登录与账号](/zh/docs/hub-accounts/)。

## 5. 接上你的机器

在跑 agent 的机器上，从[开始使用](/zh/docs/)的第 2 步做起。`anycon init` 问 hub 的时候，输入你自己 hub 的地址，不要用默认的公共 hub。想一次粘贴全部命令的话，改用选项把值直接给上：

```bash
anycon init --hub https://hub.example.com --workspace ~/anycon --name mac-mini --yes
anycon service install
anycon pair
```

这里的地址要和你在浏览器里打开的完全一致：`anycon init` 和 `anycon pair` 打印的配对链接就是用它拼出来的。然后按[开始使用](/zh/docs/)里说的，在浏览器里输入配对短码。

## 用 Docker Compose 跑

习惯用 Compose 的话，可以把 hub 和 Caddy 放在一起跑。存成 `compose.yml`：

```yaml
services:
  hub:
    image: ghcr.io/anycon-ai/hub:latest
    container_name: anycon-hub
    restart: unless-stopped
    environment:
      ANYCON_PUBLIC_URL: https://hub.example.com
    volumes:
      - anycon-data:/data

  caddy:
    image: caddy:2
    restart: unless-stopped
    ports: ["80:80", "443:443"]
    volumes:
      - ./Caddyfile:/etc/caddy/Caddyfile
      - caddy-data:/data

volumes:
  anycon-data:
  caddy-data:
```

同一个目录下放一个 `Caddyfile`，用服务名指向 hub：

```text
hub.example.com {
    reverse_proxy hub:8900
}
```

启动，然后看 token：

```bash
docker compose up -d
docker compose logs hub
```

仓库里还有一份[带 Postgres 的 compose 文件](https://github.com/anycon-ai/anycon/blob/main/docker/compose.postgres.yml)。什么时候值得用它，见[备份与升级](/zh/docs/hub-operations/)。

## 修改设置

设置都是容器的环境变量。Docker 在创建容器时就把它们定下来了，所以 `docker restart` 读不到改动。用 `docker run` 的话，删掉容器，带上新的 `-e` 参数重新运行一次；数据都在卷里，不受影响：

```bash
docker stop anycon-hub
docker rm anycon-hub
```

用 Compose 的话，改 `environment:`，再运行 `docker compose up -d`。最可能用到的几个：

| 变量 | 作用 |
| --- | --- |
| `ANYCON_PUBLIC_URL` | hub 的公网 HTTPS 地址，必填。 |
| `ANYCON_TRUSTED_PROXIES` | hub 相信哪些地址发来的 `X-Forwarded-For`。默认 `172.16.0.0/12`，覆盖 Docker 的网络。hub 不在 Docker 里跑时，改成你反代的地址，否则限速会把所有访问者都当成反代一个人。 |
| `ANYCON_PREVIEW_URL` | 开启 dev server 预览，见下文。 |
| `ANYCON_VAPID_SUBJECT` | 可选，留给推送服务的联系方式，比如 `mailto:you@example.com`。 |

登录相关的设置见[登录与账号](/zh/docs/hub-accounts/)，存储、限额和日志见[备份与升级](/zh/docs/hub-operations/)。全部变量见[部署指南](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md)。

## hub 放在家里：局域网和公网地址

常见的配置是 hub 和 daemon 跑在同一台 Mac mini 上。在家用 `http://192.168.1.10:8900`，出门经隧道或端口转发用 `https://hub.example.com`。

- `ANYCON_PUBLIC_URL` 仍然填公网地址。来自私有网段和 localhost 的明文 HTTP 请求，hub 自动放行，不用额外配置。
- 发布端口时用 `-p 8900:8900`，不要用 `-p 127.0.0.1:8900:8900`，这样局域网里才连得到；路由器上不要转发 8900 端口。
- 在局域网地址上，用访问 token 或邮箱验证码登录。GitHub 和 Google 登录只在公网地址上能用。
- 浏览器把两个地址当成两个网站，同一个浏览器就是两台设备，在每个地址上各配对一次。
- 局域网地址是明文 HTTP。同一个网络里的人能看到你的登录 cookie，看不到会话内容，会话内容始终是端到端加密的。

我们建议只用公网地址这一个入口，在家也一样。局域网地址留给没有域名或者断网的时候。

## dev server 预览：预览域名

[dev server 预览](/zh/docs/preview/)需要另一个泛域名：每个预览开在 `https://<label>.<预览域名>` 上。没配的话，Web UI 会提示「这个 hub 没有开启预览。」需要准备：

1. **一条泛域名 DNS 记录**：`*.<预览域名>` 指向 hub 所在的服务器。
2. **一张泛域名证书**。Let's Encrypt 只通过 DNS 验证签发泛域名证书，所以 Caddy 要用带你的 DNS 服务商插件的构建。
3. **反代里加一条**泛域名的配置，像主域名一样转给 hub，支持 WebSocket，传原始 `Host`。
4. **设置 `ANYCON_PREVIEW_URL`**，写成模板，比如 `https://*.preview-example.net`，然后重建容器。

最稳妥的是用一个单独的域名。用 Public Suffix List 里收录的免费动态 DNS 服务的子域（比如 `dedyn.io`）效果一样。用 hub 自己域名下的子域，比如 `*.preview.example.com`，只有默认的 `single` 模式允许，而且预览页能给整个域名写 cookie。其中的取舍、免费方案的分步教程和检查方法见[部署指南](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md)。

## 推送通知

Web Push 不用配置。hub 第一次启动时生成密钥，存在卷里的 `/data/vapid.json`。记得备份这个文件：丢了的话，所有浏览器都要重新开启通知。推送需要 HTTPS 地址；iOS 上只有添加到主屏幕的网页应用才收得到。怎么开启见[通知](/zh/docs/notifications/)。

## 镜像标签和钉住版本

镜像 `ghcr.io/anycon-ai/hub` 有这些标签：

| 标签 | 跟着什么 |
| --- | --- |
| `2027.1.0` | 就是这个版本。 |
| `latest` | 最新的 hub 正式版本。 |
| `edge`、`sha-<提交>` | main 分支。不是正式版本；除非 daemon 也从同一个提交构建，否则别用。 |

hub 连同 Web UI 有自己的版本号，格式是「年.月.当月第几次」，从 0 数起，和节点上 `anycon` 的版本号无关。0.6.8 及更早的版本，两边是同一个号。那时留下的 `0.6` 标签停在 0.6.8；如果你在用它，换成确切的版本或 `latest`。

hub 搭好之后就钉住一个确切的版本：把 `latest` 换成[发布页](https://github.com/anycon-ai/anycon/releases)上的 hub 版本号，标题是 `hub <版本>` 的就是。Web UI 的代码来自镜像，用会变的标签，浏览器里跑的代码可能在你不知道的时候就换了。升级要有意识地做，见[备份与升级](/zh/docs/hub-operations/)。

## 从公共 hub 搬过来

一个节点只属于一个 hub。搬家就是给它重新初始化、接到你的 hub 上，再把所有设备重新配对一遍。项目、会话历史、清单和规则都留在机器上，它们本来就不在 hub 上。重新初始化会给节点换一把新密钥，所以和它配对过的浏览器、手机和 CLI 全部失效；`config.toml` 也会被重写成默认设置。

1. 搭好你的 hub 并登录（上面的第 1 到 4 步）。
2. 在机器上，先把设置存一份，再停掉 daemon：

   ```bash
   cp ~/.anycon/config.toml ~/anycon-config-backup.toml
   anycon service stop
   ```

3. 重新初始化，接到你的 hub 上，workspace 和名字都和原来一样。它要你确认时，输入 `y`：

   ```bash
   anycon init --force --hub https://hub.example.com --workspace ~/anycon --name mac-mini
   ```

4. 如果你改过设置，把存的那份放回去，再把它指向新的 hub：

   ```bash
   cp ~/anycon-config-backup.toml ~/.anycon/config.toml
   anycon config set hub.url https://hub.example.com
   ```

5. 启动 daemon，配对浏览器：

   ```bash
   anycon service start
   anycon pair
   ```

6. 按[配对浏览器和手机](/zh/docs/devices/)把手机和其他设备重新配对。在旧 hub 上建立的 [Twin](/zh/docs/twin/) 连接会失效，要重新连。

一切正常之后，可以在公共 hub 的**账号设置 → 个人资料 → 删除账号…**里删掉那边的账号。daemon 连不上的话，运行 `anycon doctor`，再看[故障排查](/zh/docs/troubleshooting/)。

## 接下来

- [登录与账号](/zh/docs/hub-accounts/)：邀请别人，用邮箱、GitHub 或 Google 登录，开放注册。
- [备份与升级](/zh/docs/hub-operations/)：备份什么、怎么升级、怎么盯着 hub。
- [隐私与安全](/zh/docs/privacy/)：在你的 hub 和公共 hub 上，谁看得到什么。

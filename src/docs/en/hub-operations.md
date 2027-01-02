---
title: Backups and upgrades
description: What to back up on a self-hosted hub and on each node, how to upgrade safely, and how to keep an eye on health, bandwidth, and logs.
---

This page covers the routine work of running a small hub: backups, upgrades, and checking that it is healthy. The examples assume the `docker run` setup from [Run your own hub](/docs/self-host/). The [deployment guide](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md) goes into more depth.

## What to back up

The hub holds no session history, only metadata. Your sessions live on each node. So there are two places to back up:

| What | Where | Why it matters |
| --- | --- | --- |
| Hub database | `hub.db` in the hub's `/data` volume, or your Postgres database | Accounts, devices, pairings, invitations, audit log. Without it, every device has to pair again. |
| Push keys | `/data/vapid.json` | Without it, every browser has to turn notifications on again. |
| Admin token | `/data/admin-token` (`single` mode, unless you set `ANYCON_ADMIN_TOKEN`) | Signs in the admin account. |
| Each node's data directory | `~/.anycon/` on each machine (`%USERPROFILE%\.anycon` on Windows) | Session history, attachments, to-dos, rules, the node's key, its settings, and its paired devices. |

Backups contain secrets: the admin token, the node's private key, and session content in plain text. Store them like you store passwords.

## Back up the hub

The hub's data is in WAL-mode SQLite, so stop the hub for a moment and copy the whole volume:

```bash
docker stop anycon-hub
docker run --rm -v anycon-data:/data -v "$PWD":/backup alpine tar czf /backup/anycon-hub-$(date +%F).tgz -C /data .
docker start anycon-hub
```

Devices reconnect on their own within seconds. With Compose, the volume name carries the project name as a prefix, such as `myhub_anycon-data`; `docker volume ls` shows it.

To restore, stop the hub, replace the volume's contents, and give them back to the user the hub runs as:

```bash
docker stop anycon-hub
docker run --rm -v anycon-data:/data -v "$PWD":/backup alpine sh -c "rm -rf /data/* && tar xzf /backup/anycon-hub-2026-12-01.tgz -C /data && chown -R 65532:65532 /data"
docker start anycon-hub
```

If you schedule backups, make sure you notice when one fails, for example by having the job ping a heartbeat monitor when it succeeds.

### If you use Postgres

SQLite is enough for a personal or small-team hub. You can set `ANYCON_DATABASE_URL=postgres://user:password@host:5432/dbname` instead, for example to use a managed database; the repository has a [compose file with Postgres](https://github.com/anycon-ai/anycon/blob/main/docker/compose.postgres.yml). Switching between SQLite and Postgres starts an empty database: accounts don't move over, and every device pairs again. Postgres doesn't let you run more than one hub container either.

Back up the database with `pg_dump`, which doesn't need the hub stopped, and the `/data` volume separately, since the push keys and admin token are not in the database. With the compose file above:

```bash
docker exec anycon-postgres pg_dump -U anycon -Fc anycon > anycon-$(date +%F).dump
```

To restore, stop the hub and load the dump with `pg_restore`. The [deployment guide](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md) has the exact command.

## Back up a node

Stop the daemon, copy its data directory, and start it again. On macOS and Linux:

```bash
anycon service stop
tar czf ~/anycon-node-$(date +%F).tgz -C ~ .anycon
anycon service start
```

What is in `~/.anycon/`:

| Path | Contents |
| --- | --- |
| `config.toml` | The daemon's settings. |
| `daemon.db` | Session history, to-dos, rules, and the node's audit log. |
| `blobs/` | Image attachments. |
| `keys/` | The node's private key and the device token from the hub. |
| `peers.json` | Public keys of paired devices. |
| `logs/` | Daemon logs, kept for 7 days. |

To take only the session history to another machine, use `anycon export` and `anycon import` instead. The export doesn't include keys or paired devices. See [Use the CLI](/docs/cli/).

## Upgrade

Upgrade the hub first, then the nodes. They have separate versions that you can't compare: the hub and its Web UI use numbers such as `2027.1.0`, the daemon and CLI use numbers such as `0.6.8`. The notes of each [hub release](https://github.com/anycon-ai/anycon/releases) say which versions of `anycon` it works with. Hub 2027.1.0 works with `anycon` 0.5.1 or later.

Anycon is still on 0.x, so read the [hub changelog](https://github.com/anycon-ai/anycon/blob/main/CHANGELOG-hub.md) and the [anycon changelog](https://github.com/anycon-ai/anycon/blob/main/CHANGELOG.md) before each upgrade. When in doubt, upgrade both to the newest version.

The update notice in the node settings and in `anycon doctor` covers `anycon` only. To hear about new hub versions, watch the releases of the [repository on GitHub](https://github.com/anycon-ai/anycon).

### 1. Back up

Back up the hub and every node as above. Database changes only go forward: you can't undo an upgrade without these backups.

### 2. Upgrade the hub

Pull the new version, then remove the container and create it again with the same flags and the new tag. `docker restart` keeps the old image.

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

With Compose, change the tag in `compose.yml`, then run `docker compose pull` and `docker compose up -d`. The hub updates its database when it starts. Check the version it reports:

```bash
curl https://hub.example.com/healthz
```

A restart disconnects everyone for a few seconds. Devices and browsers reconnect on their own; pairings in progress fail and have to be started again. **Admin → Overview** shows how many people are online before you restart.

### 3. Upgrade each node

On a node installed with the install script, the daemon updates itself. Run this on the machine, or choose **Update now** in the node's settings in the Web UI:

```bash
anycon update
anycon doctor
```

The daemon restarts into the new version once it is idle, and goes back to the old version if the new one doesn't start. See [Install the daemon](/docs/install/#update).

On a node installed with Homebrew, on Windows, or from source, upgrade the binary the way you installed it, then restart the daemon so it runs the new version:

```bash
brew upgrade anycon      # or run the Windows install command again, or rebuild from source
anycon service restart
anycon doctor
```

A node with automatic installation on (`update.auto`) installs a new release as soon as its daily check finds it, which may be before you have upgraded your hub. To keep the order, leave `update.auto` off on nodes that connect to your own hub and run `anycon update` after the hub is upgraded.

### Go back to an older version

An older version refuses to start on data a newer version has already upgraded. The error says the data *was written by a newer version of anycon* and names the database migration it doesn't know. To downgrade, restore the backup from before the upgrade and run the old version. Anything since then, such as new sessions, devices, and settings, is lost.

## Health checks and monitoring

| Check | Expect | What it tells you |
| --- | --- | --- |
| `https://hub.example.com/healthz` | `200` | The hub runs, and the proxy and certificate work. The response includes the version. |
| `https://hub.example.com/readyz` | `200` | The database is reachable. |
| `https://aaaaaaaaaaaaaaaaaaaaaaaaaa.<preview domain>/__anycon/config.json` | `200` | Only with previews on: wildcard DNS, certificate, and routing work. |
| Certificate expiry | More than 14 days left | Skip it if your proxy or provider renews certificates for you. |

Run these checks from another machine, such as a free uptime monitor. A monitor on the hub's own server goes down with it. The image also has a Docker health check, so `docker ps` shows whether the container is healthy.

You don't need a metrics stack for a small hub. **Admin → System** shows the database, SMTP, push, GitHub, and Google status, counters since the last start, the versions of connected clients, and trends over 24 hours, 7 days, and 30 days. If you already run Prometheus, set `ANYCON_METRICS_TOKEN` to a random string of at least 16 characters and scrape `/metrics` with `Authorization: Bearer <token>`. It has counts only, with no account, device, or IP labels.

## Bandwidth

The hub relays all session traffic, encrypted, so your server sends out about as much as it receives, plus the Web UI's files and preview traffic. On small cloud servers, outgoing bandwidth is usually the first limit. As a rule of thumb, 1 Mbps is about 7.2 MiB per minute, shared by everyone.

- **Turn on compression in the proxy.** The Web UI's first load is close to 1 MB, and the hub doesn't compress responses itself. In Caddy:

  ```text
  hub.example.com {
      encode zstd gzip
      reverse_proxy 127.0.0.1:8900
  }
  ```

- **Measure.** `vnstat` on the host shows traffic per 5 minutes or per day; `docker stats --no-stream` shows the container's total since it started.
- **Set limits** that fit your connection. Over a limit, messages wait and are sent again, they are not dropped, and a preview pauses without affecting sessions.

| Variable | Default | Limit |
| --- | --- | --- |
| `ANYCON_RATE_CLIENT_BYTES_PER_MIN` | `10485760` (10 MiB) | Incoming bytes per minute for each browser, CLI, or SDK connection. |
| `ANYCON_RATE_DAEMON_BYTES_PER_MIN` | `104857600` (100 MiB) | Incoming bytes per minute for each node's connection. |
| `ANYCON_PREVIEW_BYTES_PER_MIN` | `536870912` (512 MiB) | Preview traffic per account per minute, both directions. On a 3 Mbps server, about `10485760` is reasonable. |
| `ANYCON_PREVIEW_MAX_CONNECTIONS` | `16` | Preview connections per account at the same time. |

## Logs

Read the hub's log with `docker logs anycon-hub`. To see only problems from the last hour:

```bash
docker logs --since 1h anycon-hub 2>&1 | grep -E 'WARN|ERROR'
```

The log never contains session content, tokens, or full email addresses. Set `ANYCON_LOG=debug` while you track down a problem, then go back to the default `info`.

Docker doesn't rotate logs by default, so they slowly fill the disk. Add `--log-opt max-size=10m --log-opt max-file=5` to `docker run`, or in Compose:

```yaml
services:
  hub:
    logging:
      driver: json-file
      options: { max-size: "10m", max-file: "5" }
```

On each node, the daemon writes its logs to `~/.anycon/logs/`, and `anycon doctor` checks the connection to the hub. For common problems, see [Troubleshooting](/docs/troubleshooting/).

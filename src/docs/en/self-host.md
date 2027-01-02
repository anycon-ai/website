---
title: Run your own hub
description: Run the Anycon hub on your own server with Docker and a TLS reverse proxy, connect your machine to it, and move off the public hub.
---

The hub is the relay that your machine and your devices connect to. This page sets up your own hub on a server you control, puts it behind HTTPS, and connects your first machine to it. It takes about half an hour if you already have a server and a domain.

## Why run your own

- **You only have to trust yourself.** The Web UI's code is served by the hub. On the public hub, using the Web UI means trusting its operator. On your own hub, the code comes from a hub you run, through a proxy you control.
- **No node limits.** By default your hub has no quotas: connect as many machines and devices as you like.
- **Account metadata stays with you.** The hub only sees metadata (which device talks to which, when, and how much), but on your own hub that metadata sits on your server.

Session history never lives on the hub, on yours or the public one. [Privacy and security](/docs/privacy/) compares the setups.

## What you need

- **A server with Docker.** A small VPS is enough, or an always-on machine at home. The image runs on `linux/amd64` and `linux/arm64`.
- **A domain name** pointing at that server, such as `hub.example.com`.
- **A reverse proxy with TLS** that supports WebSocket. The hub container speaks plain HTTP on port 8900 and does not handle certificates. This page uses Caddy, which gets certificates on its own.

Run exactly one hub container. The hub keeps routing and rate limits in memory, so several copies behind a load balancer don't work.

## 1. Start the hub

```bash
docker run -d --name anycon-hub \
  --restart unless-stopped \
  -p 127.0.0.1:8900:8900 \
  -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.example.com \
  ghcr.io/anycon-ai/hub:latest
```

- `-p 127.0.0.1:8900:8900` publishes the port on this machine only. The reverse proxy reaches it, the internet doesn't.
- `-v anycon-data:/data` keeps the database, the admin token, and the push notification keys in a Docker volume.
- `ANYCON_PUBLIC_URL` is the HTTPS address people will open, with no path. The hub uses it for cookies, for origin checks, and as the GitHub and Google sign-in callback.

## 2. Read the admin token

```bash
docker logs anycon-hub
```

On the first start, you should see:

```text
anycon-hub 2027.1.0 listening on 0.0.0.0:8900
mode: single
first run — admin token (also saved to /data/admin-token):
  7f3a9c…
open https://hub.example.com and paste it to log in
```

Copy the token. It signs you in as the hub's administrator, so keep it like a password. It is also saved in the volume as `/data/admin-token`. If the container exits instead, the log starts with `configuration error:` and names the setting to fix.

## 3. Put a reverse proxy in front

Point a DNS record for `hub.example.com` (an `A` record, plus `AAAA` for IPv6) at the server, and make sure ports 80 and 443 are open. Install Caddy on the server and put this in `/etc/caddy/Caddyfile`:

```text
hub.example.com {
    reverse_proxy 127.0.0.1:8900
}
```

Then reload it:

```bash
sudo systemctl reload caddy
```

Caddy gets a certificate for the domain and passes WebSocket through. Check that the hub answers over HTTPS:

```bash
curl https://hub.example.com/healthz
```

You should see `{"status":"ok","version":"2027.1.0"}`. Whatever proxy you use, it must support WebSocket upgrades and pass the original `Host` header to the hub. The [deployment guide](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md) has configurations for nginx, Traefik, and Cloudflare Tunnel. A tunnel is handy for a hub at home because it needs no open ports.

> **The reverse proxy is part of the trust chain.** The Web UI's code travels from the hub through your proxy to the browser, and whoever terminates TLS could change it. Terminate TLS on a proxy you control. Don't let it inject scripts into pages (analytics, page optimizers), and don't remove or override the hub's security headers, especially `Content-Security-Policy`.

## 4. Sign in

Open `https://hub.example.com`, paste the token into **Access token**, and press **Sign in**. This browser stays signed in. Because no machine is connected yet, the hub opens its setup page, with the commands for the next step already filled in.

To let other people in, or to sign in with email or GitHub, see [Sign-in and accounts](/docs/hub-accounts/).

## 5. Connect your machine

On the machine that runs your agents, follow [Getting started](/docs/) from step 2. When `anycon init` asks for the hub, type your hub's address instead of accepting the public hub. To paste the whole setup at once, pass the values as options instead:

```bash
anycon init --hub https://hub.example.com --workspace ~/anycon --name mac-mini --yes
anycon service install
anycon pair
```

Use exactly the address you open in the browser: the pairing link that `anycon init` and `anycon pair` print is built from it. Then enter the pairing code in the browser as described in [Getting started](/docs/).

## Run it with Docker Compose

If you prefer Compose, run the hub and Caddy together. Save this as `compose.yml`:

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

Next to it, a `Caddyfile` that points at the hub by its service name:

```text
hub.example.com {
    reverse_proxy hub:8900
}
```

Start both and read the token:

```bash
docker compose up -d
docker compose logs hub
```

The repository has a [compose file with Postgres](https://github.com/anycon-ai/anycon/blob/main/docker/compose.postgres.yml) too. See [Backups and upgrades](/docs/hub-operations/) for when that is worth it.

## Change a setting

Settings are environment variables on the container. Docker fixes them when it creates the container, so `docker restart` doesn't pick up a change. With `docker run`, remove the container and run it again with the new `-e` flag; the data stays in the volume:

```bash
docker stop anycon-hub
docker rm anycon-hub
```

With Compose, edit `environment:` and run `docker compose up -d`. The settings you are most likely to need:

| Variable | What it does |
| --- | --- |
| `ANYCON_PUBLIC_URL` | The hub's public HTTPS address. Required. |
| `ANYCON_TRUSTED_PROXIES` | Addresses whose `X-Forwarded-For` the hub believes. The default, `172.16.0.0/12`, covers Docker's networks. If the hub doesn't run in Docker, set it to your proxy's address, or rate limits see every visitor as the proxy. |
| `ANYCON_PREVIEW_URL` | Turns on dev server previews. See below. |
| `ANYCON_VAPID_SUBJECT` | Optional contact for push services, such as `mailto:you@example.com`. |

Sign-in settings are in [Sign-in and accounts](/docs/hub-accounts/), storage, limits, and logging in [Backups and upgrades](/docs/hub-operations/). The [deployment guide](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md) lists every variable.

## A hub at home: LAN and public address

A common setup runs the hub and the daemon on the same Mac mini. At home you open `http://192.168.1.10:8900`; away from home you use `https://hub.example.com` through a tunnel or port forwarding.

- Keep `ANYCON_PUBLIC_URL` set to the public address. The hub accepts plain HTTP from private network ranges and localhost without extra settings.
- Publish the port on the LAN with `-p 8900:8900` instead of `-p 127.0.0.1:8900:8900`, and don't forward port 8900 from your router.
- On the LAN address, sign in with an access token or an email code. GitHub and Google sign-in only work on the public address.
- The browser treats the two addresses as two sites. The same browser is two devices, so pair it on each address.
- The LAN address is plain HTTP. Someone on your network could see your sign-in cookie, but not session content, which stays end-to-end encrypted.

We recommend the public address as the only entry point, also at home. Keep the LAN address for when you have no domain or no internet connection.

## Dev server previews: a preview domain

[Dev server preview](/docs/preview/) needs a second, wildcard domain: each preview opens at `https://<label>.<preview domain>`. Without one, the Web UI says *This hub has preview turned off.* You need:

1. **A wildcard DNS record**, `*.<preview domain>`, pointing at the hub's server.
2. **A wildcard certificate** for it. Let's Encrypt issues wildcard certificates only through a DNS challenge, so Caddy needs a build with your DNS provider's plugin.
3. **A proxy entry** for the wildcard name that forwards to the hub like the main one, with WebSocket and the original `Host`.
4. **`ANYCON_PREVIEW_URL`** set to the template, such as `https://*.preview-example.net`, then recreate the container.

The safest choice is a separate domain. A subdomain of a free dynamic DNS service on the Public Suffix List (such as `dedyn.io`) works the same way. A subdomain of the hub's own domain, such as `*.preview.example.com`, is allowed only in the default `single` mode, and lets preview pages set cookies across that whole domain. The [deployment guide](https://github.com/anycon-ai/anycon/blob/main/docs/deploy.md) covers the trade-offs, a step-by-step for the free option, and checks to run.

## Push notifications

Web Push works without configuration. The hub creates its keys on first start and saves them in the volume as `/data/vapid.json`. Back that file up: if it is lost, every browser has to turn notifications on again. Push needs the HTTPS address, and on iOS only web apps added to the home screen receive it. [Notifications](/docs/notifications/) covers turning it on.

## Image tags and pinning a version

The image `ghcr.io/anycon-ai/hub` has these tags:

| Tag | Follows |
| --- | --- |
| `2027.1.0` | Exactly that release. |
| `latest` | The newest hub release. |
| `edge`, `sha-<commit>` | The main branch. Not a release; skip these unless you build the daemon from the same commit. |

The hub and its Web UI have their own version: the year, the month, and a count of that month's releases that starts at 0. It is separate from the version of `anycon` on your nodes. Up to 0.6.8 the two were the same. The `0.6` tag from that time stays at 0.6.8, so if you use it, switch to an exact version or `latest`.

Pin an exact version once your hub is set up: replace `latest` with a hub version from the [releases page](https://github.com/anycon-ai/anycon/releases), where hub releases are titled `hub <version>`. The Web UI's code comes from the image, so a moving tag can change the code your browser runs without you noticing. Upgrade on purpose, as described in [Backups and upgrades](/docs/hub-operations/).

## Move from the public hub

A node belongs to one hub. To move it, you initialize it again for your hub and pair everything again. Your projects, session history, to-dos, and rules stay on the machine: they were never on the hub. Re-initializing gives the node a new key, so every browser, phone, and CLI paired with it stops working, and it rewrites `config.toml` with default settings.

1. Set up your hub and sign in (steps 1–4 above).
2. On the machine, save a copy of your settings and stop the daemon:

   ```bash
   cp ~/.anycon/config.toml ~/anycon-config-backup.toml
   anycon service stop
   ```

3. Initialize again for your hub, with the same workspace and name as before. Answer `y` when it asks you to confirm:

   ```bash
   anycon init --force --hub https://hub.example.com --workspace ~/anycon --name mac-mini
   ```

4. If you had changed settings, put your copy back and point it at the new hub:

   ```bash
   cp ~/anycon-config-backup.toml ~/.anycon/config.toml
   anycon config set hub.url https://hub.example.com
   ```

5. Start the daemon and pair your browser:

   ```bash
   anycon service start
   anycon pair
   ```

6. Pair your phone and any other devices again, as in [Pair browsers and phones](/docs/devices/). [Twin](/docs/twin/) connections made on the old hub stop working; connect those nodes again.

When everything works, you can delete your account on the public hub under **Account settings → Profile → Delete account…**. If the daemon doesn't connect, run `anycon doctor` and see [Troubleshooting](/docs/troubleshooting/).

## Where to next

- [Sign-in and accounts](/docs/hub-accounts/): invite people, sign in with email, GitHub, or Google, and open sign-up.
- [Backups and upgrades](/docs/hub-operations/): what to back up, how to upgrade, and how to watch the hub.
- [Privacy and security](/docs/privacy/): who sees what, on your hub and on the public one.

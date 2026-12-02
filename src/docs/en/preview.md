---
title: Dev server preview
description: Open the dev server an agent started, and the HTML reports it wrote, from your laptop or phone through an end-to-end encrypted tunnel.
---

When an agent starts a dev server on your machine, say `npm run dev` on port 5173, you can open that app from the session in any browser, your phone included. The page travels through its own end-to-end encrypted tunnel to your machine, like your sessions do. There is no port to open, no VPN, and nothing to deploy.

## Before you start

- **A hub with previews turned on.** The public hub at hub.anycon.ai has them. A self-hosted hub needs a preview domain, see [On a self-hosted hub](#on-a-self-hosted-hub).
- **A session whose agent started a dev server.** Ask for it in plain words, for example *start the dev server in the background and tell me the port*. Agents usually run it as a background command, so the session can go on.
- Previews are on by default on every node. If you don't see a **Preview** view, read [Stop or turn off previews](#stop-or-turn-off-previews).

## Open a preview

1. In the session header, switch to **Preview**. It sits next to **Chat** and, in a Git project, **Changes**. On a narrow phone screen it is in the ⋯ menu.
2. Pick the dev server's port under **Port**. The list shows the ports this session's processes are listening on and refreshes every few seconds. Until the agent has started a server, it reads **No ports yet**.
3. Wait for the page to load in the view.

You should see your app, served live from your machine. Use **Path** to go to another page, **Reload** after a change, and **Open in new tab** to give it the whole window. On a phone, a new tab usually works better than the embedded view.

Each port gets its own web address, which stays the same from one preview to the next. Logins and local storage in the app survive, the way they do on `localhost`.

## Which ports you can preview

By default the node only lets you reach servers the session started:

- the listening process was started by the session's agent, or
- its working folder is inside the session's working folder, so a dev server keeps counting after the agent process has exited.

On macOS and Linux, the second rule also covers a server you started yourself in that folder. On Windows the node can't see a process's working folder, so only the first rule applies. To preview any other port, list it on the machine:

```bash
anycon config set preview.allow_ports '[3000, 8000]'
```

Allowed ports show up in the list marked **config**. **Other port…** lets you try a port that isn't listed, and the node tells you if it isn't allowed.

The node finds listening ports with `lsof` on macOS and Linux. If `lsof` isn't installed, the view says so, and only ports in `preview.allow_ports` work. The node connects only to `127.0.0.1` and `::1`, so a server listening only on a LAN address can't be previewed.

## Stop or turn off previews

- **Stop preview** in the view disconnects the preview of that port on all your devices. You can start it again at any time.
- **Node settings → Preview** lists every open preview, with the device that opened it and when it expires. **Close** disconnects one.
- A preview link is valid for 24 hours. Change that with **Preview link lifetime** under **Node settings → Limits**.
- **Dev server preview** under **Node settings → Limits** turns previews off for the whole node and closes every open one. From a browser you can only turn it off. To turn it on again, run this on the machine:

```bash
anycon config set preview.enabled true
```

## Open HTML reports and other files the agent wrote

Agents often write a report, such as a test coverage page or a benchmark chart, as an HTML file in the project. You can open it as a web page through the same tunnel:

- Click a link to the `.html` file in the agent's reply, or
- open the file in the project's **Files** browser and choose **Open as web page**.

It opens in a new tab. The node serves files read-only from that project's folder, so the report's pictures, styles and scripts load too. Hidden files such as `.env` and the `.git` folder are never served, and folders aren't listed. A path that ends in `/` serves that folder's `index.html`.

> A report's scripts run in the preview, not in Anycon. They can still read the project's other files through the tunnel and send them elsewhere, as a dev app could. Open reports you have reason to trust.

## Known limitations

- Links in the app that are written as `http://localhost:5173/…` don't work. Relative links do.
- A hard refresh goes back to the preview's loading page, which reloads the app once.
- Some browsers don't let an embedded preview start. The preview then shows a button to open it in a new tab instead.
- The app can't register its own service worker inside a preview.
- An app whose Content Security Policy uses nonces or `strict-dynamic` without `'self'` blocks the preview's helper script. Pages load, but WebSockets and cookies don't work.
- Requests that are in flight when the tunnel reconnects fail and aren't retried.
- Scripts in the previewed app can read the access key stored for that preview's address.
- The hub limits preview traffic per account. Above the limit, previews pause. Sessions are not affected.

## What the hub sees

Previews run on a separate domain (`*.aiplace.app` on the public hub), and each one uses its own Noise tunnel to the daemon. The hub sees that a preview is open and how much traffic it carries, not the pages.

The small loader page that sets up the tunnel is served by the hub, so the same trust caveat as the Web UI applies: a malicious or compromised hub could serve a modified loader. See [Privacy and security](/docs/privacy).

## On a self-hosted hub

Previews need a domain for previews, with a wildcard DNS record and certificate, set up by whoever runs the hub. Without one, the **Preview** view doesn't appear. See [Run your own hub](/docs/self-host).

## Where to next

- [Sessions and approvals](/docs/sessions): ask the agent to start the server and follow what it does.
- [Worktrees and changes](/docs/worktrees): run several branches of the same app side by side.
- [Configuration](/docs/configuration): every `preview.*` setting.

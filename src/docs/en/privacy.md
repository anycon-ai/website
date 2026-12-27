---
title: Privacy and security
description: What stays on your machine, what the hub sees, who you trust when you use the Web UI, and how to pick a setup that fits how sensitive your work is.
---

This page explains what stays on your machine, what the hub can see, and which setup to choose for the work you do. It summarizes the [privacy model](https://github.com/anycon-ai/anycon/blob/main/docs/privacy.md) in the Anycon repository and adds practical advice. The repository's text is the full and authoritative version.

## The short version

- Session history is stored **on your machine** (the daemon), never on the hub.
- The daemon and every client talk over **Noise end-to-end encryption**. The hub sees metadata: which device talks to which, when, and how many bytes, plus account-level data like device names and account identifiers.
- **The Web UI's code is served by the hub.** Using the Web UI means trusting the operator of that hub. For sensitive use, **self-host the hub**, or use the **CLI / SDK**, whose code you install yourself.
- With a [local direct connection](/docs/devices/#local-direct-connection), the browser and node send their encrypted session traffic over loopback. The hub still serves the Web UI and handles sign-in and the device list.
- Pairing codes are generated on the daemon and never sent to the hub. The default 16-character code holds up against offline guessing even by a malicious hub.
- **Dev server previews** run on a separate domain and travel through their own Noise tunnel to the daemon. The hub sees that a preview is open and how much traffic it carries, not the pages. The preview loader is also served by the hub, like the Web UI.
- **What agents can do through Anycon is limited by guardrails, not isolation.** `anycon mcp`, to-dos, rules, and Twin each restrict what an agent may do (none of them can approve a permission request), but an agent with a shell can work around most of those limits.
- **The daemon checks for updates once a day, unless you turn it off.** The request to `anycon.ai` carries the version, OS, and architecture, and no account, device, or node identifier. Installing an update downloads it from GitHub; automatic installation is off by default.

## Choose a setup

Who you have to trust depends on which hub you use and which client you use it with.

| Setup | Who you trust | A good fit for |
| --- | --- | --- |
| Public hub, Web UI | The operator of hub.anycon.ai, because that hub serves the Web UI's code | Trying Anycon, and work you would be fine keeping in a hosted service |
| Public hub, CLI or SDK | The code you installed. The hub routes ciphertext and sees metadata | Sensitive work while you stay on the public hub |
| Your own hub, any client | Yourself, plus whatever runs your hub: the server, and the reverse proxy that terminates TLS | Sensitive work in the browser and on your phone |

You can start on the public hub and move to your own later. See [Run your own hub](/docs/self-host/).

Whichever you pick, the model provider behind your agent still sees what the agent sends it. Claude Code on your machine still sends prompts to its provider. Anycon doesn't change that.

## What the hub keeps about your account

The hub stores little:

- a display name, and an email address if you linked one (or one that GitHub or Google reported as verified)
- for a linked GitHub or Google account, the provider and its stable user ID, but no username, avatar, or access token
- your device list, with when each device was last seen and the network prefix of the IP address it last connected from (the first 24 bits of an IPv4 address or 48 bits of an IPv6 address, never the full address)
- audit records such as sign-ins

You can delete your account under **Account settings → Profile → Delete account…**. The hub removes those records and keeps only a deletion record without an IP address. Your session history was never on the hub, so deleting the account doesn't touch it.

## What a hub's admins can see and do

An admin of the hub you use can see the account metadata above (but not the IP prefixes of your devices), when your account was last seen, whether it is online, and the hub's audit records, whose sign-in entries include an IP prefix and the browser's user agent.

An admin can suspend your account, change its limits, sign it out of its browsers, revoke its devices, or delete it. An admin **cannot** see session content, sign in as you, or change your sign-in methods.

On your own hub, that admin is you.

## What stays in your browser

The Web UI keeps a device key, a token, and a cache of recent sessions in the browser's storage, unencrypted. Anyone who can use that browser profile can use them.

- **Sign out** ends your session with the hub, but the device key, token, and cache stay on the computer.
- **Sign out and remove this device** revokes the browser on every node that is online, signs you out, and deletes the local data.
- **Account settings → Storage → Clear the cache** deletes cached session history and attachments only. It keeps the device key.

> On a shared or borrowed computer, use **Sign out and remove this device**, not just **Sign out**. When you unlock a node with its node password there, don't let the browser save the password.

## Agents and Anycon's guardrails

Anycon is not a sandbox. Agents run as your user on your machine, with access to your files and credentials. Review the permission mode before you start a [session](/docs/sessions/) or hand a to-do to an agent. A dangerous mode can be preselected with a warning and no further confirmation if the node allows it. The agent may then run commands or edit files without asking.

Several Anycon features let agents do more on their own. Each has limits, and none of them can approve a permission request:

- [`anycon mcp`](/docs/mcp/) lets another agent list, search, and drive your sessions. It has no tool to approve or deny a permission request.
- Agents can add items to your [to-do list](/docs/inbox-todos/), but not change or delete them. Their items are marked as added by an agent.
- During a turn you start, an agent can [hand a to-do to another agent or start a flow](/docs/inbox-todos/#ask-an-agent-to-dispatch-from-a-session). The node records who started the turn and which session made the request. It cannot verify what you asked for. Review the command under the current session’s approval rules. The new run cannot use a mode that skips approvals.
- A [rule](/docs/rules/) an agent proposes does nothing until you confirm it.
- [Twin](/docs/twin/) starts sessions only in projects you allow, always with the agent's "no push, no PR" option on.

These are guardrails on Anycon's own interfaces. An agent that can run shell commands can work around most of them, for example by running `anycon` itself. If you configure a judgement backend, Twin and rule extraction can send it to-dos, rules and session excerpts. Flow drafts and judge steps can also send it your description, to-do text and selected step outputs.

To check the exact text Anycon added to an agent’s input, expand the entry in the [session history](/docs/sessions/). Entries over 64 KiB are marked and cut short.

See [what a flow can run](/docs/flows/) and [what mirroring and remote checks send to another node](/docs/mirror/).

## Previews and HTML reports

A dev server preview reaches your machine through its own end-to-end encrypted tunnel, on a domain separate from the Web UI. By default the daemon only forwards to ports that an agent session opened. The same tunnel opens HTML reports that an agent wrote inside a project. A report's scripts can read the project's other files and send them elsewhere, just like a dev app can, so only open reports you have reason to trust. See [Dev server preview](/docs/preview/).

## The daily update check

Once a day the daemon asks `https://anycon.ai/releases.json` whether a newer release exists and shows a notice in `anycon doctor` and in the node settings. The check itself downloads nothing; installing an update is a separate step, described below.

The request carries only a `User-Agent` with the version, OS, and architecture. anycon.ai's server and the network provider in front of it see the request's IP address and time. The project keeps these requests in an access log for at most 30 days and uses them to count active daemons by country, version, and platform. Afterwards only the counts are kept.

To turn it off:

```bash
anycon config set update.check false
```

Or set `ANYCON_UPDATE_CHECK=0` in the daemon's environment. Paired devices cannot turn it back on remotely.

### Installing an update

Only a daemon installed with the install script on macOS or Linux installs updates itself. Automatic installation is off by default. The daemon downloads a release when you turn on `update.auto` and its check finds a newer release, when you run `anycon update` on the machine, or when a paired device chooses **Update now** (allowed unless you set `update.remote` to `false` on the machine). If the daemon isn't running, `anycon update` downloads it instead.

- The release is downloaded from GitHub. GitHub and its download hosts see the request's IP address, time, and the version requested.
- Before installing, the daemon checks the release's build provenance offline, with trust roots built into the binary. It doesn't contact the Sigstore transparency log or refresh those roots over the network. The check trusts the Anycon repository's release workflow and the people who can change it or push release tags, GitHub Actions, and Sigstore's public-good instance.
- A compromised anycon.ai can hide an update or announce a version that doesn't exist, which makes the daemon try a download. It can't make the daemon install anything that fails verification or isn't newer than what runs now. With `update.auto` on, it can make the node install an existing newer release that passes verification.
- A compromised paired device can start the installation of the newest release the node already knows about, while `update.remote` is on. It can't change `update.auto`, `update.remote`, or `update.check`: those can only be changed on the machine. A paired device can also open a session and have an agent run commands as the node's user.

## Report a security problem

Please don't open a public issue. Report it privately through GitHub (**Security → Report a vulnerability** in the [Anycon repository](https://github.com/anycon-ai/anycon/security)) or by email to security@anycon.ai. The [security policy](https://github.com/anycon-ai/anycon/blob/main/SECURITY.md) lists what is in scope and the known limitations.

For the public hub at hub.anycon.ai, the [privacy policy](/privacy/) and [terms of service](/terms/) apply.

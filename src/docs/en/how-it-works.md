---
title: How Anycon works
description: The three parts of Anycon (the daemon, the hub, and your devices), the words the rest of the docs use, and what happens when something is offline.
nav: How it works
---

Anycon has three parts: a daemon on the machine that runs your agents, a small relay called the hub, and the devices you use to reach them. Knowing which part does what makes the rest of these docs easier to follow, and tells you what to check when something doesn't connect.

## The three parts

```text
your machine                        hub                                 your devices

anycon daemon     ── dials out ──►  accounts, routing   ◄── connect ──  Web UI, phone
├ Claude Code                       relays ciphertext                   anycon CLI
└ Codex, …                          sees metadata only                  TypeScript SDK

          ◄══════════════ end-to-end encrypted (Noise) ══════════════►
```

**The daemon** runs on your machine: a Mac mini at home, a workstation, a server. It is the `anycon` binary running as a background service. It starts your agents, translates what they do into messages your devices can show, stores the session history in a local database, and keeps one outgoing connection to the hub.

**The hub** is a small relay. It knows your account and your devices, brings two devices together when you pair them, forwards encrypted messages between them, sends push notifications, and serves the Web UI to your browser. It doesn't run agents, store session history, or read your messages. You can use the public hub at [hub.anycon.ai](https://hub.anycon.ai) or [run your own](/docs/self-host/).

**Your devices** are the clients: the Web UI in any browser (your phone included), the `anycon` command line, and the [TypeScript SDK](/docs/sdk/) for scripts. They all speak the same protocol, so anything you start on one shows up on the others.

## Why you need no VPN or open ports

Both the daemon and your devices connect *out* to the hub, the same way a browser connects to a website. The hub then matches them up. Nothing connects *in* to your machine, so it works behind a home router, on a laptop on hotel Wi-Fi, or behind a firewall that allows outgoing HTTPS.

The cost is that the hub has to be reachable by both sides, and your machine has to be on and online while you work with it remotely.

## Words you will see

| Word | What it means |
| --- | --- |
| **Node** | A machine running the daemon, as it appears in the Web UI. You can pair several. The public hub's free plan allows one per account. |
| **Device** | Anything paired with a node: a browser, a phone, a CLI install on another computer, a script using the SDK. Each has its own key. |
| **Account** | Who you are on a hub. You sign in with an email code, GitHub or Google, or an access token, depending on the hub. Your account decides where messages go. It doesn't open a node on its own: pairing does. |
| **Pairing** | The one-time step that lets a device talk to a node. `anycon pair` prints a code on the node, and you enter it on the device. The code never reaches the hub. See [Pair browsers and phones](/docs/devices/). |
| **Node password** | An optional password to unlock the node from a new device and confirm changes such as allowing dangerous permission modes remotely. |
| **Workspace** | The folder on the node that holds your projects, `~/anycon` in the getting started guide. |
| **Project** | A folder in the workspace, or another folder you linked. See [Projects](/docs/projects/). |
| **Session** | One conversation with one agent in one project. It runs on the node and keeps running when you close the browser. See [Sessions and approvals](/docs/sessions/). |
| **Permission request** | The agent asking before it runs a command or edits a file. It shows up on every paired device. |
| **Worktree** | An optional separate checkout and branch for one session, so several agents can share a repository. See [Worktrees and changes](/docs/worktrees/). |
| **Space** | A group of nodes, such as home and work. See [Several machines and spaces](/docs/spaces/). |

## What is encrypted

Every device that pairs with a node gets its own end-to-end encrypted channel to it (Noise). Prompts, replies, diffs, files, and approvals travel inside that channel and are decrypted only on the node and on your device. The hub sees metadata: which device talks to which, when, and how many bytes, plus account-level data like device names and account identifiers.

The Web UI's code is served by the hub, so using the Web UI means trusting the operator of that hub. The CLI and SDK run code you install yourself. [Privacy and security](/docs/privacy/) explains what this means in practice and when to run your own hub.

## When something is offline

**You close the browser.** Nothing stops. Sessions run on the node. When an agent needs an answer, the request waits on the node and shows up on whichever paired device you open next. Turn on [notifications](/docs/notifications/) to hear about it right away.

**Your machine sleeps or loses its connection.** The node shows as offline, and the Web UI keeps showing what it had cached. Messages you send while it is offline are kept on your device as unsent and go out when the node comes back. The daemon reconnects by itself after the machine wakes. If you want a Mac to be reachable around the clock, turn off automatic sleep in its system settings.

**The hub is unreachable.** Remote devices lose their connection. On the node itself, the CLI still works over the local socket, and a browser already using a [local direct connection](/docs/devices/#local-direct-connection) can continue talking to the node.

**You lose a device.** Revoke it from another paired device or with `anycon revoke` on the node. See [Pair browsers and phones](/docs/devices/).

## Next

- [Install the daemon](/docs/install/) on your machine.
- [Agents](/docs/agents/): which agents Anycon can run, and how it finds them.
- [Privacy and security](/docs/privacy/): the full picture of who can see what.

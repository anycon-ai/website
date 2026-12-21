---
title: Getting started
description: Go from nothing to your first Anycon session in about ten minutes, using the public hub at hub.anycon.ai.
---

With Anycon, your coding agents run on the workstation at home, alongside your code and tools. Take a lightweight laptop to start tasks, review changes and preview the app in a browser. You can answer approval requests on your phone.

This guide gets you to your first session on the public hub at [hub.anycon.ai](https://hub.anycon.ai). Then [test the setup on a different network](#before-you-leave-home) while you're still at home. To use your own hub, start with [Run your own hub](/docs/self-host/), then come back to step 2.

[Follow the complete guide](/blog/anycon-from-zero/) to fix a bug from your phone and give Twin the weekday regression check.

## Before you start

You need three things:

- **A machine to run your agents.** macOS, Linux, or Windows. Pick the one that has your code, your tools, and your credentials: a Mac mini at home, a workstation, a server. It has to be on and online whenever you want to reach your agents.
- **A coding agent on that machine**, installed and signed in. For example [Claude Code](https://claude.com/product/claude-code) or [Codex CLI](https://developers.openai.com/codex/cli). Anycon doesn't ship an agent. It runs the ones you already use, with your own subscription. See [Agents](/docs/agents/) for the full list.
- **A browser.** Any modern browser works, on a laptop or a phone. There is nothing to install on the phone.

You don't need a public IP address, a VPN, or port forwarding. [How Anycon works](/docs/how-it-works/) explains why.

## 1. Create an account on the hub

Open [hub.anycon.ai](https://hub.anycon.ai) and enter your email address. The hub emails you a 6-digit code. Enter it, and your first sign-in creates your account.

Because you have no machine connected yet, the hub opens a setup page. It shows the commands for the next steps and a field for the pairing code. Keep this tab open.

The free plan on the public hub has two nodes (machines running the Anycon daemon) per account.

## 2. Install anycon

On the machine that runs your agents, install the `anycon` binary. It is both the background service (the **daemon**) and the command-line tool.

| Platform | Command |
| --- | --- |
| macOS, Linux | `curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh \| sh` |
| Windows (PowerShell) | `irm https://github.com/anycon-ai/anycon/releases/latest/download/install.ps1 \| iex` |

On macOS and Linux, use the install script: that installation can update itself. You can also install with Homebrew (`brew install anycon-ai/tap/anycon`), but then you upgrade with `brew upgrade anycon` and the daemon can't update itself.

Check that it is on your `PATH`:

```bash
anycon version
```

The install script puts `anycon` in `~/.local/bin`. If that folder is not on your `PATH`, the script prints the line to add to your shell profile. On Windows, open a new terminal so the new `PATH` takes effect. [Install the daemon](/docs/install/) covers supported platforms, install locations, and building from source.

## 3. Set up the node

```bash
anycon init
```

`anycon init` turns this machine into a node. It asks three questions, each with a short explanation and a default you accept by pressing Enter:

- **Hub**: the hub this machine connects to. The default is the public hub, `https://hub.anycon.ai`, which is the one you just signed in to. If the address you type isn't valid, it asks again.
- **Workspace**: the folder your projects live in, `~/anycon` by default. Every folder directly inside it is a project you can work in from the browser. Anycon creates the folder if it doesn't exist.
- **Node name**: how this machine appears in the Web UI. The default is the machine's hostname. Use something you will recognize on a small screen.

It then shows a summary and writes nothing until you confirm. Once you confirm, it creates the node's configuration and keys.

Next it offers to start the daemon now and every time you log in. Answer yes. On macOS this is a launchd agent, on Linux a systemd user service, and on Windows a scheduled task. None of them need administrator rights. `init` waits until the daemon has connected to the hub. If you decline, you can do the same later with `anycon service install`.

If you only want to try Anycon for a few minutes, decline and run `anycon daemon` in a separate terminal instead. It stops when you close that terminal.

## 4. Pair your browser

Last, `init` asks whether to pair a browser now. Answer yes. It prints a 16-character pairing code such as `7K3P-Q2MX-4FWD-H8RT` and a pairing link, then waits up to five minutes. Back in the browser, type the code into **Pairing code** and press **Pair**.

If you skipped this question, or the code expired, run this on the machine for a new code:

```bash
anycon pair
```

You should see the connection diagram light up as the browser and your machine connect. The hub then asks two optional questions before it opens the node:

- **Set a node password?** We recommend it. With a node password you can unlock this machine from a new phone or a borrowed laptop, even when none of your paired devices is at hand.
- **Turn on notifications?** The browser can tell you when a session needs your approval or has finished, even with the tab closed.

You can change both later. The pairing code is generated on your machine and never sent to the hub. [Pair browsers and phones](/docs/devices/) explains the other ways to add a device.

## 5. Start your first session

From the node menu at the top of the sidebar, choose **Manage nodes** and select your machine. Its home page lists the folders in your workspace (`~/anycon` by default) as projects. If it's empty, choose **New project** to create one or clone a Git repository.

Open a project and choose **New session**. Pick an agent and check **Permission mode** before sending your first task, for example *run the tests and fix whatever fails*. You can follow the reply as it streams in.

If the selected mode requires approval for an action, a card shows what the agent wants to do. Read it before you allow or deny the request. You can answer on any paired device.

[Sessions and approvals](/docs/sessions/) explains models, permission modes, attachments, and what happens when you close the tab.

## 6. Add your phone

On your phone, open [hub.anycon.ai](https://hub.anycon.ai). On an iPhone or iPad, first tap Share, then Add to Home Screen, and open Anycon from the new icon: on iOS, only web apps on the home screen get push notifications.

Sign in with the same email. Your account already has a node, so Anycon offers to unlock it. The easiest way is **Approve on a paired device**: the browser you paired in step 4 shows a request, you approve it there, and you type the 6-digit code it shows into the phone. If you set a node password, you can use it instead.

If you are at the machine, you can also pair the phone by scanning a QR code with its camera. The link opens in the phone's browser.

```bash
anycon pair --qr
```

[Pair browsers and phones](/docs/devices/) covers every way to add a device.

## Check that everything is healthy

On the machine that runs your agents:

```bash
anycon doctor
anycon agents
```

`anycon doctor` checks the daemon, the connection to the hub, and the agent CLIs. `anycon agents` lists the agents the daemon found. If an agent you expect is missing, see [Agents](/docs/agents/). For anything else, see [Troubleshooting](/docs/troubleshooting/).

## Before you leave home

1. **Check the home machine.** Leave it powered on, online and [awake](/docs/install/#keep-the-machine-awake). Check that the [daemon runs as a service](/docs/install/#run-the-daemon). After a reboot, you may need to sign in before it starts. Anycon can't dismiss operating system dialogs for you.
2. **Try another network.** Keep the workstation on your home network. Connect the laptop to your phone's cellular hotspot and open the hub in its paired browser. Open a web project that uses Git. Start a session in a new worktree and choose a permission mode that asks before edits. Ask the agent to change one heading and start the dev server.
3. **Check approvals on your phone.** When a request appears in [Inbox](/docs/inbox-todos/), read it, answer on the phone and check that the session continues on the laptop.
4. **Verify the result.** In the laptop browser, open [Changes](/docs/worktrees/#review-the-changes) to check the diff. In [Preview](/docs/preview/#open-a-preview), select the server's port and look for the new heading.

## Where to next

- [How Anycon works](/docs/how-it-works/): the daemon, the hub, devices, and what is encrypted.
- [Pair browsers and phones](/docs/devices/): QR codes, node passwords, and approving a new device from one you already have.
- [Worktrees and changes](/docs/worktrees/): let several agents work on one repository, each on its own branch.
- [Inbox and to-dos](/docs/inbox-todos/): clear what waits for you without opening each session.
- [Run your own hub](/docs/self-host/): move off the public hub when you are ready.
- [Privacy and security](/docs/privacy/): what the hub sees, who you trust, and when to self-host.

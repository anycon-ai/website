---
title: FAQ
description: Short answers to the questions people ask before and after they start using Anycon.
---

Short answers, with links to the page that has the details.

## Before you start

### What does Anycon cost?

Anycon is open source under the Apache-2.0 license. The public hub at [hub.anycon.ai](https://hub.anycon.ai) has a free plan with two nodes (machines running the daemon) per account. A hub you [run yourself](/docs/self-host/) has no such limit.

Your agents are billed by their own providers, as they are today. Anycon runs the agent CLIs you are already signed in to. It doesn't resell tokens.

### Do I need an API key?

Not for Anycon. Each agent uses whatever sign-in it already has on your machine: a subscription login or an API key, as you set it up for that agent. See [Agents](/docs/agents/).

### Which agents does it work with?

Claude Code and Codex through native adapters, Antigravity CLI, and agents that speak the Agent Client Protocol, such as Gemini CLI, OpenCode, Goose, Kimi Code, Qwen Code, Cursor, GitHub Copilot, and Pi. You can add any other ACP agent yourself. See [Agents](/docs/agents/).

### Does my computer have to stay on?

Yes. The agents run on your machine, so it has to be on and online whenever you want to reach them. Turn off automatic sleep on a Mac that should be reachable around the clock. See [Install the daemon](/docs/install/#keep-the-machine-awake).

### Do I need to install an app on my phone?

No. Open your hub's address in the phone's browser and pair it. Adding the page to the home screen is optional, but on iOS it is needed for push notifications. See [Notifications](/docs/notifications/).

### Which systems does the daemon run on?

macOS (Apple silicon and Intel), Linux (x86_64 and arm64), and Windows (x64). See [Install the daemon](/docs/install/#supported-platforms).

## Privacy and security

### Can the hub read my code or my sessions?

The hub relays end-to-end encrypted traffic and sees metadata: which device talks to which, when, and how many bytes, plus account-level data like device names and account identifiers. Session history stays on your machine.

The Web UI's code is served by the hub, though, so using the Web UI means trusting the operator of that hub. For sensitive work, run your own hub, or use the CLI or SDK. See [Privacy and security](/docs/privacy/).

### Is Anycon a sandbox?

No. Agents run as your user on your machine, with access to your files and credentials. What limits them is the agent's own permission prompts, which you answer. Read each request before you allow it.

### Does Anycon collect telemetry?

The daemon checks once a day whether a newer release exists, and anycon.ai uses those requests to count active daemons. The request carries the version, OS, and architecture, and no account, device, or node identifier. You can turn it off. Nothing else in the daemon, CLI, or SDK contacts anycon.ai. See [Privacy and security](/docs/privacy/#the-daily-update-check).

### Who else can see my sessions?

Only devices paired with your node can open its sessions. Being signed in to your account isn't enough: a new device has to be paired, or unlocked with a code, an approval from a paired device, or the node password. See [Pair browsers and phones](/docs/devices/).

## Using Anycon

### Can I open a terminal on my machine through Anycon?

No, on purpose: Anycon has no remote shell. You work through agents, approve their commands, and can browse project files read-only. If a terminal is what you need, SSH is the right tool for that.

### Can several agents work in the same repository?

Yes. Give each session its own Git worktree and branch, so they don't step on each other. See [Worktrees and changes](/docs/worktrees/).

### What happens if I close the browser in the middle of a session?

The session keeps running on your machine. When the agent needs an answer, the request waits and shows up on the next paired device you open. See [How Anycon works](/docs/how-it-works/#when-something-is-offline).

### Can I use more than one machine?

Yes. Pair each machine as its own node, and group them into spaces such as home and work. The public hub's free plan allows two nodes per account. See [Several machines and spaces](/docs/spaces/).

### Can my team share a node?

Anycon is built for one person driving their own agents. A hub in `multi` mode can host many accounts, each with its own nodes, but sharing sessions within a team is not in scope.

### Can I script it?

Yes. The `anycon` CLI starts and follows sessions from any terminal, the [TypeScript SDK](/docs/sdk/) does the same from code, and [`anycon mcp`](/docs/mcp/) lets another agent drive your sessions. See [Use the CLI](/docs/cli/).

## Hubs

### Should I use the public hub or my own?

Start on the public hub if you want to try Anycon in a few minutes. Run your own if your work is sensitive and you want to use the Web UI, if you need more than two nodes, or if you want to depend on nobody else's server. See [Run your own hub](/docs/self-host/).

### Can I move from the public hub to my own later?

Yes. Your session history is on your machine, not on the hub, so nothing needs to be exported from the hub. You point the daemon at the new hub and pair your devices again. See [Run your own hub](/docs/self-host/).

### What if the hub goes down?

Remote devices have to wait for the hub to return. Sessions and their history stay on the node. The local CLI keeps working, as does a browser on that machine with an active [local direct connection](/docs/devices/#local-direct-connection).

## Help

### Something doesn't work. Where do I start?

Run `anycon doctor` on the machine that runs your agents, then see [Troubleshooting](/docs/troubleshooting/).

### Where do I report a bug or ask for a feature?

In [GitHub issues](https://github.com/anycon-ai/anycon/issues). The Web UI's **Help & feedback** links there too. Report security problems privately, as described in [Privacy and security](/docs/privacy/#report-a-security-problem).

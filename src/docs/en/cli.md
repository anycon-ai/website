---
title: Use the CLI
description: Start, follow, and approve sessions from a terminal, on the machine that runs your agents or on any other computer paired with it.
---

The `anycon` binary you installed is the daemon and a command-line client in one. From a terminal you can start a session, watch the agent work, answer its permission requests, and manage the node. That works on the machine that runs your agents, and on any other computer you pair with it: a laptop, a server, a CI runner.

This page covers the two kinds of commands, pairing another machine, the everyday flow, and output conventions for scripts. It ends with a reference of every command. For any command, `anycon help <command>` lists all of its options.

## Two kinds of commands

- **Local management**: `init`, `daemon`, `service`, `pair`, `passwd`, `devices`, `revoke`, `rename-device`, `doctor`, `audit`, `config`, `logs`, `export`, `import`. They talk to the daemon on the same machine through a local socket (a named pipe on Windows), never through the hub. Run them on the machine that runs your agents.
- **Client commands**: everything that works with sessions and projects, such as `agents`, `projects`, `ls`, `new`, `send`, `attach`, `approve`, `todo`, and `mcp`. The CLI acts as a paired device, just like a browser, and reaches the node through the hub with end-to-end encryption.

When a client command targets the daemon on the same machine, the CLI skips the hub and uses the local socket. So on your Mac mini, `anycon new` works even while the network is down. Which node a client command goes to:

1. With `--node mac-mini`: that node. If it is the daemon on this machine, through the local socket.
2. Without `--node`: the daemon on this machine, if one is running.
3. Otherwise the one node this machine is paired with. If there are several, the CLI asks you to pick one with `--node`.

`--local` always uses the local socket.

## Use the CLI from another machine

[Install `anycon`](/docs/install/) on the other machine. You don't need `anycon init` or a daemon there: the CLI pairs with your node as a client device. The node must already belong to your account, which it does once you have paired a browser with it as in [Getting started](/docs/).

### Pair with a code

On the machine that runs your agents:

```bash
anycon pair
```

Or, in the Web UI, choose **Node settings → Devices → Add device**. Then, on the other machine:

```bash
anycon connect https://hub.anycon.ai --code 7K3P-Q2MX-4FWD-H8RT
```

You should see `Paired with node mac-mini (…) via https://hub.anycon.ai`. `--code` also accepts the pairing link. This is also the way to pair from a script. `--name` sets how this machine shows up in the node's device list; the default is the hostname.

### Join with your account

If you are away from the node, you can sign in instead and unlock the node from a device you already paired:

```bash
anycon connect https://hub.anycon.ai
```

The CLI asks for your email address and the 6-digit code the hub emails you. Then it asks which node, if your account has several, and how to unlock it:

| `--via` | What you do |
| --- | --- |
| `scan` | The terminal shows a QR code. On a paired phone, choose **Scan to approve a new device** in the Web UI and scan it. |
| `approve` | Approve the request on a paired device, then type the 6-digit code that device shows. |
| `code` | Type an access code from **Add device** on a paired device, or from `anycon pair --enroll` on the node. |
| `password` | Type the node password, set with `anycon passwd`. |

To skip the questions, pass them up front: `anycon connect https://hub.anycon.ai --node mac-mini --via password --email you@example.com`. Joining needs an interactive terminal; in scripts, use a pairing code. The sign-in only lasts for this step: the CLI is a device, not a signed-in account. If your hub only offers GitHub or Google sign-in, use a pairing code. [Pair browsers and phones](/docs/devices/) explains access codes and node passwords.

### See and remove pairings

```bash
anycon nodes
anycon disconnect mac-mini
```

`anycon nodes` lists the nodes this machine is paired with, their hub, and whether they are online. `anycon disconnect` only forgets the pairing on this machine. The node still lists the device until you revoke it there, with `anycon revoke` on the node or under **Node settings → Devices** in the Web UI.

The CLI keeps its device key and token in `~/.anycon/client/<hub-host>/`, one set per hub (`ANYCON_HOME` moves `~/.anycon`). Anyone who can read those files can act as this device, so keep them as private as an SSH key.

## Everyday flow

### 1. Look around

```bash
anycon projects
anycon agents
```

`anycon projects` lists the node's projects: the folders in its workspace and any directories you linked. `anycon agents` lists the agents the daemon found, with the ids of their models, reasoning levels, and permission modes.

### 2. Start a session

```bash
anycon new --project my-app "run the tests and fix whatever fails"
```

The CLI prints the session id and streams the agent's reply into the terminal. Each tool call is one gray line, such as `▸ bash: cargo test`. When the turn ends, it prints a usage line and returns.

- `--agent codex` picks the agent. You only need it when more than one agent is ready.
- `--model`, `--thinking`, and `--mode` take the ids that `anycon agents` lists.
- `--worktree` works in a new Git worktree and branch, `--here` in the project directory itself. Without either, the node's default applies. See [Worktrees and changes](/docs/worktrees/).
- `--file report.pdf` attaches a file. Repeat it for more files.
- Leave out `--project` for a scratch session that isn't tied to a project.
- `--no-wait` prints only the session id and returns.

### 3. Answer permission requests

When the agent asks for permission, the CLI prints what it wants to do and the options the agent offers, each with a key, such as `[a] Allow`. Type the key, or the option's number, and press Enter. If the request is long, the CLI shows the first 2,000 characters; press `v` to read all of it before you answer. Control characters and escape sequences from the agent are shown as visible text, so the agent can't hide part of a command or rewrite what is already on screen.

The same request appears on every paired device. If you answer it in the browser, the CLI says which device answered and keeps streaming.

To answer from another terminal, or later:

```bash
anycon pending
anycon approve 4f2a
anycon deny 4f2a -m "leave the migrations alone"
```

`anycon pending` lists the requests waiting for an answer. A unique prefix of the request id is enough. `approve` allows once; `approve --session` allows for the rest of the session. If the agent doesn't offer a one-time allow, `approve` fails instead of granting more.

> `--auto-approve` on `new`, `send`, and `attach` approves one-time tool permissions without asking. Mode changes, plans, and questions still wait for you. Anycon is not a sandbox: the agent runs as your user, so only use it where you would accept anything the agent might do.

### 4. Come back to a session

```bash
anycon ls
anycon send last "now update the changelog"
anycon attach last
anycon cancel last
```

`anycon ls` shows the 20 most recent sessions; `--all` includes archived ones, and `--status waiting` shows the ones waiting for you. Wherever a command takes a session, you can give its id, a unique prefix of it, or `last` for the most recent session.

`send` sends another message and streams the reply. `attach` replays what you missed and follows the session; Ctrl+C detaches, and the agent keeps working. `cancel` interrupts the current turn. `history` prints the whole conversation. [Sessions and approvals](/docs/sessions/) explains turns, queued messages, and archiving.

## Global options

These work with every command, before or after the subcommand.

| Option | What it does |
| --- | --- |
| `--node <name>` | The node to use, by name or id prefix |
| `--hub <url>` | The hub to use, when this machine is paired through more than one |
| `--local` | Always use the daemon on this machine, through the local socket |
| `--json` | Machine-readable output |
| `--no-color` | No colors. Setting `NO_COLOR` does the same |
| `--timeout <secs>` | How long to wait for each request, 30 seconds by default |

## Output and exit codes

Output is meant for people by default. With `--json`, every command prints JSON instead; streaming commands such as `new`, `attach`, and `projects clone` print one JSON event per line. Text from agents and sessions is always shown with control characters escaped, even when piped; use `--json` when you need it verbatim. Errors go to stderr as `error: <code>: <message>`.

| Exit code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | General error, including a turn that failed or was cancelled, a quota, or an incompatible version |
| 2 | Invalid arguments or values |
| 3 | The node is offline, or the local daemon isn't running |
| 4 | Not paired or not initialized, including a node whose key changed or a device that seems to be revoked |
| 5 | Refused: the node forbids it, or an access code or node password was wrong |
| 130 | Interrupted with Ctrl+C |

## Shell completions

`anycon completions <shell>` prints a completion script for `bash`, `zsh`, `fish`, `powershell`, or `elvish`. Save it where your shell looks for completions, creating the folder if needed:

| Shell | Command |
| --- | --- |
| bash | `anycon completions bash > ~/.local/share/bash-completion/completions/anycon` |
| zsh | `anycon completions zsh > ~/.zfunc/_anycon`, then add `fpath=(~/.zfunc $fpath)` before `compinit` in `~/.zshrc` |
| fish | `anycon completions fish > ~/.config/fish/completions/anycon.fish` |
| PowerShell | Add `anycon completions powershell \| Out-String \| Invoke-Expression` to your `$PROFILE` |

Open a new shell afterwards.

## Known limitation: one hub connection per device

The hub allows one connection per device, and every CLI command that goes through the hub opens its own. So on a machine paired as a client, a second remote command takes over the connection of the first. If `anycon new` is still streaming and you run `anycon approve` in another terminal, the stream stops with exit code 3 and a message that another process took over.

Run remote commands one after another instead: start with `anycon new --no-wait`, then use `anycon pending` and `anycon approve`, and `anycon attach` when you want to watch. Or answer the request in the browser. Commands that reach the node through the local socket aren't affected.

## Command reference

### Set up and run

| Command | What it does |
| --- | --- |
| `anycon init` | Set up this machine as a node: ask for the hub, workspace, and name, create the config, keys, and workspace folder, then offer to start the daemon and pair a browser. See [Install the daemon](/docs/install/) |
| `anycon daemon` | Run the daemon in the foreground |
| `anycon service` | `install`, `uninstall`, `start`, `stop`, `restart`, or `status` the background service |
| `anycon doctor` | Check the daemon, hub connection, agents, and service, with fixes. See [Troubleshooting](/docs/troubleshooting/) |
| `anycon config` | `get`, `set`, `edit`, or print the `path` of `config.toml`. See [Configuration](/docs/configuration/) |
| `anycon logs` | Show the daemon's log; `-f` keeps following it |
| `anycon stats` | Uptime, session count, disk use, and hub connection |
| `anycon version` | Version and platform |
| `anycon completions` | Print a shell completion script |

### Devices and pairing

| Command | What it does |
| --- | --- |
| `anycon pair` | Print a pairing code for a new device; `--qr` draws a QR code, `--enroll` makes an access code. See [Pair browsers and phones](/docs/devices/) |
| `anycon passwd` | Set, change, turn off, or check the node password |
| `anycon devices` | List the devices paired with this node |
| `anycon revoke` | Revoke a device |
| `anycon rename-device` | Rename a device |
| `anycon connect` | Pair this machine's CLI with a node, by code or with your account |
| `anycon nodes` | List the nodes this machine's CLI is paired with |
| `anycon disconnect` | Forget this machine's pairing with a node |

### Projects and agents

| Command | What it does |
| --- | --- |
| `anycon agents` | List agents with their models and permission modes; `--refresh` checks again |
| `anycon projects` | List projects, or `create`, `clone`, `link`, `unlink`, `browse`, `rename`, and `trash` them. See [Projects](/docs/projects/) |

### Sessions

| Command | What it does |
| --- | --- |
| `anycon ls` | List sessions |
| `anycon new` | Start a session and follow its first turn |
| `anycon send` | Send a message to a session, with optional files |
| `anycon attach` | Follow a session; Ctrl+C detaches without cancelling |
| `anycon history` | Print a session's history |
| `anycon cancel` | Interrupt the current turn |
| `anycon pending` | List permission requests waiting for an answer |
| `anycon approve` | Approve a permission request |
| `anycon deny` | Deny a permission request, with an optional message |
| `anycon search` | Full-text search across sessions |
| `anycon rename` | Change a session's title |
| `anycon archive` / `unarchive` | Archive a session, or bring it back |
| `anycon delete` | Delete a session and its history |
| `anycon promote` | Turn a scratch session into a project |

### Worktrees and changes

| Command | What it does |
| --- | --- |
| `anycon diff` | Show a session's changes. See [Worktrees and changes](/docs/worktrees/) |
| `anycon sync` | Merge new commits from the base into the session's branch |
| `anycon worktrees` | List the worktrees Anycon created, or `remove` one |

### Data

| Command | What it does |
| --- | --- |
| `anycon export` | Export session history and attachments to a zip file. The file contains your conversations in plain text |
| `anycon import` | Import sessions from an export; existing sessions are skipped |
| `anycon audit` | Show the node's audit log |

### To-dos, flows, rules, Twin, and MCP

| Command | What it does |
| --- | --- |
| `anycon todo` | Add, list, close, and hand out to-do items. See [Inbox and to-dos](/docs/inbox-todos/) |
| `anycon flow` | List and manage flows, start a run from a to-do, and check its progress. See [Run a flow](/docs/flows/) |
| `anycon rule` | Add, confirm, and manage rules for how agents work. See [Rules](/docs/rules/) |
| `anycon twin` | Configure Twin and answer its questions. See [Twin](/docs/twin/) |
| `anycon mcp` | Run an MCP server so other agents can drive sessions. See [Let other agents drive sessions](/docs/mcp/) |

`anycon todo run` and `anycon flow run` can also run on your behalf during a supported, active turn. See [Dispatch from a session](/docs/inbox-todos/#ask-an-agent-to-dispatch-from-a-session).

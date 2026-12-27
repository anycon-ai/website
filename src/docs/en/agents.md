---
title: Agents
description: Which coding agents Anycon can run, how the daemon finds them, and how to turn them off, add another ACP agent, and set their defaults.
---

Anycon doesn't ship an agent. The daemon runs the agent CLIs that are already installed and signed in on its machine, with your own subscriptions and settings. This page lists the agents it supports, explains how it finds them, and shows how to turn one off, add another, or change how long a session waits for it.

## Supported agents

| Agent | ID | How Anycon talks to it | Command and requirements |
| --- | --- | --- | --- |
| Claude Code | `claude-code` | Native adapter | `claude`, version 2.1.0 or newer |
| Codex | `codex` | Native adapter | `codex`, `codex-cli` 0.157.0 or newer |
| Antigravity CLI | `antigravity` | Native adapter | `agy acp` |
| Gemini CLI | `gemini` | ACP | `gemini --acp` |
| OpenCode | `opencode` | ACP | `opencode acp` |
| Goose | `goose` | ACP | `goose acp` |
| Kimi Code | `kimi` | ACP | `kimi acp` |
| Qwen Code | `qwen` | ACP | `qwen --acp` |
| Cursor | `cursor` | ACP | `cursor-agent acp` |
| GitHub Copilot | `copilot` | ACP | `copilot --acp` |
| Pi | `pi` | ACP | `pi-acp`, installed with `npm i -g pi-acp` |
| Any other ACP agent | a name you choose | ACP | see [Add another ACP agent](#add-another-acp-agent) |

A **native adapter** speaks the agent's own interface. [ACP](https://agentclientprotocol.com) (Agent Client Protocol) is an open protocol that many agents support, and Anycon uses version 1 of it. What a session can do depends on the agent. For example, [rules](/docs/rules/) only reach agents that accept a system prompt, which generic ACP agents don't.

Gemini CLI still works through ACP, but personal users were moved to Antigravity CLI on June 18, 2026. If that includes you, install Antigravity CLI instead.

### Sign the agent in first

Anycon can't sign an agent in for you, because signing in often needs a browser or a terminal on the machine. Run the agent once on the machine and sign in the way it asks:

| Agent | Sign in with |
| --- | --- |
| Claude Code | `claude` |
| Codex | `codex login` |
| Antigravity CLI | `agy`, or `agy acp --login`. For an API key, set `GEMINI_API_KEY`. |
| ACP agents | the agent's own login command. `anycon agents` shows a hint. |

### Continue a Claude Code session after changing accounts

When you sign in to a different Claude account on the node, Claude Code may refuse to open a conversation started under the previous account. To keep using the original account, sign back in on the node and retry. To continue under the new account, choose **Use this account** in the session. The new account receives the conversation, including files Claude has read, so Anycon asks you to confirm each time.

## How the daemon finds agents

When the daemon starts, and again from time to time, it checks each agent:

1. It looks for the agent's command on the daemon's `PATH` and in common install folders, and uses the first copy that runs.
2. It checks the version and whether the agent is signed in.
3. It asks the agent which models, reasoning levels, and permission modes it offers.

Anycon never installs an agent and never fetches one with `npx` or `uvx`. If the command isn't on the machine, the agent counts as not installed.

Claude Code, Codex, and Antigravity CLI are always listed, as **Not installed** if they are missing. The ACP agents in the table only show up once their command is installed.

### See what the daemon found

```bash
anycon agents
```

For each agent you see its ID, status, version, and path, then its models and permission modes. When an agent isn't ready, an `issue:` line says why and a `hint:` line says what to run.

The same list is in the Web UI under **Node settings → Agents**, where each agent has a status such as **Ready**, **Not installed**, **Not signed in**, **Version too old**, or **Disabled**.

After you install an agent or sign it in, check again right away instead of waiting for the next periodic check:

```bash
anycon agents --refresh
```

In the Web UI, press **Re-detect**.

### The service doesn't use your terminal's PATH

If an agent works in your terminal but Anycon reports it as not installed, the daemon is probably looking at a different `PATH`. A service starts outside your terminal, so it doesn't inherit what you set there.

- **macOS and Linux.** When the daemon starts, it asks your login shell for its environment, and finds and starts agents with it, `PATH` included. Variables you export in your shell profile, such as API keys, reach the agents the same way. It also looks in `~/.local/bin`, `~/.bun/bin`, `~/.cargo/bin`, `/opt/homebrew/bin`, `/usr/local/bin`, `~/.nvm/versions/node/*/bin`, `~/.volta/bin`, and `~/.npm-global/bin`. Put the agent's folder on your `PATH` in your shell's startup files (for zsh `~/.zprofile` or `~/.zshrc`, for bash `~/.bash_profile` or `~/.profile`), then restart the daemon.
- **Windows.** The daemon doesn't use a shell. It uses your user environment variables as they were when it started, and also looks in the usual npm, Scoop, Volta, Bun, and Cargo folders. After changing `PATH`, restart the daemon. If the agent is still missing, sign out of Windows and back in.

```bash
anycon service restart
```

Or skip the search and give the full path to the program:

```bash
anycon config set agents.claude-code.command /Users/me/.local/bin/claude
anycon service restart
```

`anycon doctor` prints where it found each agent and warns when it found one outside your login shell's `PATH`. An agent found that way may still fail to start if it needs a runtime, such as `node`, that is also missing from the `PATH`.

## Turn an agent off or on

Turn off an agent you don't want offered in new sessions:

```bash
anycon config set agents.codex.enabled false
```

For an ACP agent, the key has `acp` in it:

```bash
anycon config set agents.acp.goose.enabled false
```

This takes effect right away. The agent stays in the list as **Disabled**. Set the value back to `true` to turn it on again.

## Add another ACP agent

Any agent that speaks ACP over standard input and output can be added by giving it a name and a command:

```bash
anycon config set agents.acp.my-agent.command "my-agent --acp"
anycon agents
```

- The name goes into the key. Use up to 32 lowercase letters, digits, `-`, or `_`. Names Anycon already uses, such as `claude-code`, `codex`, or `antigravity`, are taken.
- The command is the program and its arguments, the same as you would type it. Its first word has to be on the daemon's `PATH`, or be a full path.
- The agent appears without a restart. Its display name is the one the agent reports.

Change the command of a listed ACP agent the same way, for example `agents.acp.opencode.command`.

ACP agents don't say which of their permission modes are risky, so Anycon treats them all as normal. To mark modes that let the agent act without asking as dangerous, list their IDs, as `anycon agents` shows them. For a mode with the ID `full-auto`:

```bash
anycon config set agents.acp.my-agent.dangerous_modes '["full-auto"]'
```

## Start timeout

When you send a message, the session waits for the agent's first output. If nothing arrives within the agent's start timeout, the turn ends with *agent did not respond within 2 minutes*, and you can send again. The wait covers the agent's start and the model's first reply, so long conversations take longer.

The default is 2 minutes. To change it for one agent, open **Node settings → Agents**, find the agent's card, and set **Start timeout** under **Agent settings**. Any value from 10 seconds to 1 hour works, and it applies right away. On the machine:

```bash
anycon config set agents.claude-code.start_timeout 5m
```

For an ACP agent the key is `agents.acp.<id>.start_timeout`.

## Models, reasoning levels, and permission modes

Anycon has no built-in list of models or modes. The daemon asks each agent, so you see what that agent offers on that machine, with that account:

- **Models.** Claude Code offers the same list as `/model` in Claude Code, which depends on your account and CLI version, plus the model set in `~/.claude/settings.json` or `ANTHROPIC_MODEL`. You can also choose **Custom…** and type any model ID it accepts. Codex offers the models it reports, plus the model set in `~/.codex/config.toml`. An ACP agent offers whatever models it lists. If it lists none, there is no model picker.
- **Reasoning levels.** For Claude Code and Codex they depend on the model you pick. An ACP agent has one set for all its models.
- **Permission modes.** Each agent has its own: Claude Code has modes such as `default`, `acceptEdits`, `plan`, and `bypassPermissions`. Codex has `read_only`, `workspace`, `auto_review`, and `full_access`. If you manually select a dangerous mode, the Web UI asks you to confirm. If the node allows it, a [new session](/docs/sessions/) or a manual to-do dispatch can reuse a dangerous mode such as **Full Access** with a warning and no second confirmation.

To hide dangerous modes on a node entirely:

```bash
anycon config set permissions.allow_dangerous_modes false
```

You can also turn off **Allow dangerous permission modes** under **Node settings → Limits**. Turning it back on from a paired device requires the node password.

The node keeps default choices for new sessions. Set them under **Node settings → Agents** in each agent's **Defaults for new sessions**, then press **Save as node default**. They apply to new sessions from all your devices.

[Sessions and approvals](/docs/sessions/) shows how to pick these for a session and change them later. If an agent is missing or won't start, see [Troubleshooting](/docs/troubleshooting/#agents).

If the agent is installed on another node, use [mirroring](/docs/mirror/) to make it available here.

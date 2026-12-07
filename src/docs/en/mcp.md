---
title: Let other agents drive sessions
description: Run anycon mcp so another agent can list, search, start and drive sessions on your node through MCP tools, while permission requests stay with you.
nav: MCP
---

`anycon mcp` is an [MCP](https://modelcontextprotocol.io) server. Register it with an agent or editor that speaks MCP, and that agent can list your projects and sessions, read and search them, start new sessions, send them messages and add to-dos. It has no tool to answer permission requests: those still come to you.

Use it when you want one agent to hand work to others, for example to start a session in another project and read back what it did.

## Before you start

- `anycon` installed on the machine where the MCP client runs. See [Install the daemon](/docs/install/).
- Either the daemon running on that same machine, or that machine's CLI paired with the node you want to reach. See [Use the CLI](/docs/cli/).
- An MCP client that can start a server over stdio.

## Register the server

The server command is `anycon` with the argument `mcp`. Most clients take a configuration like this:

```json
{ "mcpServers": { "anycon": { "command": "anycon", "args": ["mcp"] } } }
```

In Claude Code, one command does it:

```bash
claude mcp add anycon -- anycon mcp
```

You should see eleven tools from the `anycon` server in your client. If the daemon isn't running, the server still starts and lists its tools, but tool calls return an error until the daemon is up.

The client starts `anycon` with its own `PATH`. If it can't find the command, use the full path that `which anycon` prints. If you set `ANYCON_HOME` for the daemon, pass the same value in the server's environment.

## Local or through the hub

By default the server talks to the daemon on the same machine, over its local socket. The audit log (`anycon audit`) records those actions as `local-mcp`, so you can tell them apart from commands you typed.

To drive sessions on another machine, pair this machine's CLI with that node first, then add `--node` with the node's name:

```bash
claude mcp add mac-mini -- anycon mcp --node mac-mini
```

The calls then go through the hub, end-to-end encrypted like any other client, and the node records them under this machine's CLI device. The hub only sees metadata such as sizes and timing.

## Tools

| Tool | What it does |
| --- | --- |
| `list_agents` | The agents on the node, with their status, models and permission modes |
| `list_projects` | Projects, with their Git branch, whether they have changes, and how many sessions are active |
| `list_sessions` | Sessions, newest first. Filter by project or status |
| `read_session` | A session's status and its recent messages, without tool output |
| `search_sessions` | Full-text search over all sessions |
| `create_session` | Start a session with a first message. Choose the project, agent, model, thinking level, permission mode and whether it gets its own worktree |
| `send_message` | Send a message to a session |
| `cancel_turn` | Interrupt a session's current turn |
| `get_diff` | The files a session changed, or the patch for one file |
| `list_todos` | Your [to-dos](/docs/inbox-todos/) on the node |
| `add_todo` | Add a to-do. It is marked as added by an agent and waits in **Inbox** under **Later** |

`create_session` and `send_message` wait for the turn their message started, up to `timeout_seconds` (50 seconds by default, at most 600). The result says how it ended:

- `completed`: the agent's final text for that turn, the session status and usage.
- `waiting_permission`: the agent asked for permission. The call returns at once. A person answers in the Web UI or with `anycon approve` and `anycon deny`.
- `still_running`: the time ran out and the turn carries on. Check later with `read_session`.

Many MCP clients stop a tool call after about 60 seconds. For long tasks, keep the default timeout and poll with `read_session`.

## What it can't do

- **Answer permission requests.** No tool approves or denies anything. Requests wait for you on a paired device.
- **Use dangerous permission modes.** `create_session` refuses modes the node marks as dangerous (modes that run tools without asking), including when the agent's default mode is one, and `send_message` refuses sessions already in one. Start the server with `--allow-dangerous-modes` to allow them. The node's own `permissions.allow_dangerous_modes` must be on as well.
- **Set anything else on a session.** There are no environment variables and no other session settings.
- **Change your to-do list beyond adding to it.** There are no tools to change, close or delete to-dos, and none for rules or Twin.
- **Start or drive sessions from inside an Anycon session.** If the server runs inside an agent that Anycon started, for example a Claude Code session you opened in the Web UI that has the `anycon` server configured, `create_session`, `send_message` and `cancel_turn` refuse by default. Reading and `add_todo` still work. Start the server with `--allow-nested` to allow them.

Both flags go after `mcp`, the same way as `--node` above. Add them only when you mean to: the defaults keep an agent from starting unsupervised or nested sessions by accident.

## Guardrails, not isolation

> An agent wired to `anycon mcp` acts with the permissions of your CLI. The limits above sit on this interface, not around the agent: an agent can change its own environment and MCP configuration, and one that can run shell commands can run `anycon` itself. Every session it starts still asks you for permission the way the agent is set up to, so read those requests as carefully as any other. See [Privacy and security](/docs/privacy/#agents-and-anycons-guardrails).

## Where to next

- [Use the CLI](/docs/cli/): pair the CLI with a node and drive sessions from a terminal.
- [TypeScript SDK](/docs/sdk/): the same from a script.
- [Sessions and approvals](/docs/sessions/): what the agents you start this way ask you.
- [Inbox and to-dos](/docs/inbox-todos/): review the to-dos agents add.

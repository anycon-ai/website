---
title: Sessions and approvals
description: Start an agent session, pick its model and permission mode, follow its work, answer its permission requests, and come back to it from any device.
---

A session is one conversation with one agent, running in a project on your machine. This page covers starting a session, reading what the agent does, answering what it asks, and what happens when you close the browser.

## Before you start

- A node that is online, with at least one agent ready. `anycon agents` on the machine lists them; [Agents](/docs/agents/) helps if one is missing.
- A project to work in, or none at all for a temporary session. See [Projects](/docs/projects/).

## Start a session

1. Open the project and choose **New session**. The sidebar has the same button.
2. Under the input, set the options. On a phone they sit behind the ⚙ button.
3. In a Git project, choose where the agent works: in a new worktree on its own branch, or in the project folder itself. See [Worktrees and changes](/docs/worktrees/).
4. Describe the task and press Enter (on a phone, tap **Send**).

You should land on the session page with your message at the top and the agent's reply streaming in below it.

| Option | What it sets |
| --- | --- |
| **Agent** | Which agent runs the session. Shown only when the node has more than one. |
| **Model** | The agent's own model list. **Custom…** takes any model id, if the agent allows it. |
| **Thinking** | The reasoning level. The choices depend on the model, and the menu is hidden for models without levels. |
| **Permission mode** | What the agent may do without asking you, such as Claude Code's Always Ask or Accept File Edits, or Codex's Workspace. |
| **More** | Options specific to the agent, for example Claude Code's "Fast mode" and "No push, no pull requests". |

A new session starts with the values you used last on this browser, then the node's defaults (**Node settings → Agents**, **Save as node default**), then the agent's own defaults. A dangerous mode, one in which the agent acts without asking, is never picked for you. Choosing one asks you to confirm with **I understand, switch**, and the session header shows the mode in red while it is on. To forbid these modes on a node altogether, turn off **Allow dangerous permission modes** under **Node settings → Limits**.

## Change options later

The agent is fixed for the life of a session. Model, thinking level, permission mode and the **More** options can change at any time and apply from the next turn. If you change one while the agent is working, it shows **Change will apply when this turn ends**.

## Read the conversation

- **Replies** stream in as Markdown. Code blocks have a copy button. Images from the internet are not loaded until you click them, so an agent can't send data out through an image address.
- **Tool calls** are one-line rows: a command, a file read, a search. Expand a row for the full command and its output. File edits expand into a diff.
- **Thinking** shows as **Thinking…** and folds into one line when it's done. To always expand or hide it, go to **Account settings → Appearance → Thinking blocks**.
- **Plans** appear as a checklist card that updates in place as the agent works through it.
- **Links to files** in the agent's text open in the Web UI's file browser. HTML reports open as a web page, see [Dev server preview](/docs/preview/#open-html-reports-and-other-files-the-agent-wrote).

Each turn ends with a line such as "Took 3m 12s · 5 files changed", followed by the model, tokens and cost when the agent reports them.

## Answer permission requests

When the agent wants to do something its permission mode doesn't allow on its own, the turn pauses and a card appears. It shows what the agent wants to do: the full command, the file path, or the diff. The session shows **Needs approval**, and your devices get a notification if you turned them on ([Notifications](/docs/notifications/)).

- **Pick one of the answers on the card.** The agent supplies them. Typically: allow this once, allow it for the rest of the session, or deny.
- **Answer on any device.** The same card is on every paired device, and the first answer wins. The card then folds into one line, such as "Allowed by iPhone". A device that answers too late sees **Another device already answered this request.**
- **Leave a note.** Some cards have a text box. What you type goes to the agent with the answers that accept a note, usually deny, so the agent knows what to do instead.
- **Plans and questions** use the same cards. For a plan you either let the agent go ahead or send it back to keep planning. For a question you pick or type answers and submit them.
- A card marked **Dangerous** means the agent asks to switch to a mode in which it would act without asking you again.
- If the node has an **Approval timeout** (off by default, under **Node settings → Limits**), the card counts down, and an unanswered request is denied when time runs out.

[Inbox and to-dos](/docs/inbox-todos/) collects the waiting requests from every session in one list.

> The permission mode and your answers are what stand between the agent and your machine. Anycon is not a sandbox: the agent runs as your user and can do whatever you allow it to.

## Send follow-ups while it works

You can type while the agent is working. For most agents the send button becomes **Queue for next turn**, and your message is marked **Will be sent after this turn ends**. Agents that accept input mid-turn, such as Codex, get it right away: the button reads **Send into current turn**. If you then stop that turn, a message the agent may not have read is marked **May not have been delivered**, with **Send again**.

## Stop a turn

Choose **Stop** next to the input, or press Esc twice on a desktop. The agent stops what it is doing and any permission request it was waiting on is denied. The session stays open, so send the next message whenever you like.

## Attach images and files

Choose **+** → **Add files or photos**, paste into the input, or drag files onto it. The node must be online.

- **Images** are prepared in your browser before upload: shrunk to at most 2,000 pixels on the long side and recompressed if large. JPEG photos lose their location and other metadata. Agents that take images, like Claude Code and Codex, get them directly.
- **Other files** are uploaded unchanged. The node saves them in the session's working folder under `.anycon/attachments/` and tells the agent where they are. In a Git repository, that folder is excluded from `git status`.

The Web UI takes up to 10 files per message. By default a single file can be 10 MiB (`sessions.max_attachment_bytes`) and one message 20 MiB in total.

## Close the tab and come back later

The agent runs on your machine, not in the browser. Close the tab, lock your phone, switch devices: the session keeps going, and its history is stored on the machine. Open it from any paired device and you catch up from where you left off.

- If the node is offline when you send, the message stays in your browser marked **Not sent** and goes out once the node is back.
- After a turn, the agent process stays alive for 20 minutes (`sessions.idle_timeout`), then exits to save memory. Your next message resumes the conversation, so nothing changes for you.
- A session that was running when the daemon restarted shows **Interrupted**. Your next message resumes it.
- If the agent seems stuck, **Restart agent** in the session info panel, which you open from the session header, restarts its process and resumes the conversation.

## Get notified when it finishes

Choose the flag **Notify when done** in the session header. You get one notification when the session finishes, background work included, and then the flag clears. It works even when the node is set to notify only for sessions nobody is watching. See [Notifications](/docs/notifications/).

## See usage and cost

The session info panel shows the number of turns, the cost so far, and how full the context window is, for example `23% · 46k / 200k`. Agents signed in with a subscription may also report **Usage limits**, such as the 5-hour and weekly limits. Anycon shows only what the agent reports. It doesn't count tokens or bill anything itself.

## Archive and delete

**Archive** in the session info panel hides a finished session from the list. It isn't available while the agent is running or waiting for approval. Archived sessions appear under the **Archived** filter on the project page, and you need **Unarchive** before you can send to one again. Archiving a session that has its own worktree asks what to do with the worktree, see [Worktrees and changes](/docs/worktrees/#clean-up).

**Delete** removes the session's history and attachments from the node. The agent's own session files, such as Claude Code's, are left alone.

## If the agent doesn't start

If the agent sends nothing back within 2 minutes of your message, the turn ends with "agent did not respond within 2 minutes", and you can send again. Long conversations make some agents slow to produce their first output. To give one agent more time, raise **Start timeout** for it under **Node settings → Agents** (10 seconds to 1 hour), or on the machine:

```bash
anycon config set agents.claude-code.start_timeout 5m
```

If the node is already running as many sessions as **Concurrent sessions** allows (6 by default), new turns wait as **Queued** instead. Other problems are covered in [Troubleshooting](/docs/troubleshooting/).

## From the CLI

| Task | Command |
| --- | --- |
| Start a session and follow it | `anycon new --project my-app --agent claude-code "run the tests and fix whatever fails"` |
| Send a follow-up | `anycon send last "now update the changelog"` |
| Follow a running session | `anycon attach last` |
| Stop the current turn | `anycon cancel last` |
| List and answer requests | `anycon pending`, `anycon approve <id>`, `anycon deny <id> -m "use the staging database"` |
| Archive | `anycon archive last` |

`anycon new` and `anycon send` take `--file <path>` for attachments. See [Use the CLI](/docs/cli/) for the rest.

## Where to next

- [Worktrees and changes](/docs/worktrees/): give each session its own branch and review its diff.
- [Inbox and to-dos](/docs/inbox-todos/): answer requests from all sessions in one place.
- [Agents](/docs/agents/): which agents work, and their models and permission modes.

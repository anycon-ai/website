---
title: Inbox and to-dos
description: Clear everything that waits for you across your nodes from one page, jot down to-dos in a couple of taps, and hand them to an agent to do while you review the result.
---

The **Inbox** is the Web UI's home page. It collects everything that waits for you on all your nodes, so you can answer it without opening each session. **To-dos** is a list of things to do later. You can do an item yourself or hand it to an agent and review what comes back.

## Before you start

- A node paired with your browser. If you don't have one yet, start with [Getting started](/docs/).
- To hand a to-do to an agent, the node needs a [project](/docs/projects/) for the agent to work in. A Git repository with at least one commit lets the agent work in its own [worktree](/docs/worktrees/), away from your working copy.

Your to-do list is stored on the node, in the daemon's database. Every device paired with that node sees the same list. If you have several nodes, each one has its own list. The Web UI can show them together, see [Several machines and spaces](/docs/spaces/).

## The Inbox

The Inbox has three sections:

| Section | What's in it | What you can do there |
| --- | --- | --- |
| **Now** | Permission requests, plans, questions (from agents and from [Twin](/docs/twin/)), device requests, [flows](/docs/flows/) waiting for you, and sessions that failed in the last 7 days | Read the request and answer it, answer a flow gate or review a pause, approve or deny a device, **Open** or **Archive** a failed session |
| **To review** | To-dos an agent or a flow has finished | **Approve**, **Needs more work…**, **Open the changes** |
| **Later** | To-dos an agent added and [rules](/docs/rules/) an agent proposed | **Accept** or **Dismiss** a to-do; **Confirm**, **Edit, then confirm** or **Reject** a rule |

Only **Now** counts toward the number on the Inbox tab, the app badge and the browser tab title. **To review** and **Later** show their count on the section heading, because nothing is blocked while they wait. At the bottom, **In progress** lists sessions that are still running and to-dos an agent is working on.

### Clear it without opening sessions

1. Open **Inbox**. On a desktop the first item in **Now** is selected and its details are on the right. On a phone it is expanded in place.
2. Read the details. Check the node, project, session, and the command or file in the request. The card also shows the working directory if the agent supplies one. There are no answer buttons on the row itself, so you always see the whole request before you answer.
3. Pick one of the answers the agent offers. The next item is selected for you.
4. Repeat until you see **Nothing is waiting for you**.

When a new request moves into view, its buttons stay locked for a moment so a double tap doesn't answer the next item by accident. If a request is answered on another device while you read it, the Inbox doesn't pick the next one for you. It shows **No longer waiting for you** with a **Next** button.

Tapping a [notification](/docs/notifications/) opens the Inbox at that request. Items from an offline node are marked **Cached**: you can read them, and answer once the node is back.

## Add a to-do

All of these open the same input:

| Where | How |
| --- | --- |
| Phone home screen | Long-press the Anycon icon and choose **Add a to-do**, where your phone supports app shortcuts |
| Phone, in the app | Open the menu and tap **+** next to **To-dos** |
| Desktop | Press `C` on any page |
| Command palette | Press `⌘K`, type the to-do, then press `⌘Enter` |
| A session | On desktop, select text in a message and choose **Add to to-dos** to keep a link to the message. On a phone, copy the text and paste it into a new to-do using **+** |

Type one line and choose **Add**. The first line is the title. Anything after a line break becomes the notes. Below the input are optional fields you can leave alone: **Node**, **Who does it**, **Project**, **Due** and **Repeat**. The input stays open so you can add the next one, and the confirmation has **Undo**.

You can add to-dos while the node is offline. They are marked **Not synced** and sent when the node is back.

## Hand a to-do to an agent

The node has to be online for this step.

1. Open the to-do and choose **Let an agent handle it**.
2. For **Single session**, choose a project, agent and model. Check **Permission mode** before you hand it over. As in a [new session](/docs/sessions/), a saved dangerous mode may be preselected with a warning and no further prompt.
3. Under **Where it works**, keep **In a new git worktree (isolated)** if you can. **Directly in the project directory** has no isolation: the agent's changes land in your working copy.
4. Keep **No push, no pull request** checked when possible. Claude Code and [mirrored agents](/docs/mirror/) can block commands such as `git push` or `gh pr create` by matching command patterns. A script that pushes can still get through. If the agent can't enforce this option, you must untick it before handing over the to-do.
5. Optionally open **Show the full first message**. The agent gets the title, the notes and a few lines Anycon adds, such as a request for a short report at the end. **Rules given to the agent** lists the [rules](/docs/rules/) that go into its system prompt.
6. Choose **Hand over**.

You should see a confirmation such as "Handed to Claude Code." with **Open the session**. The session belongs to the to-do from now on, and the to-do shows what the session is doing: **Agent is working**, **Waiting for your decision** (a permission request, a question, an error or a cancelled turn), or **Ready to review**.

You can hand the same to-do over again, up to 20 times. Each time a new session starts, and its first message includes the reports from the last five rounds, so the next agent knows what happened. Those reports are written by agents. Anycon labels them as reports, not instructions, but a session that was hit by a prompt injection can still pass text on to the next one.

## Review the result

When the agent finishes a round, you get a notification and the to-do appears in **Inbox** under **To review**.

1. Open **Review** on the to-do, or **Open the review page** from the Inbox. You see the agent's report under **Result**, the files it changed with their diffs, and how many actions the agent's own reviewer denied.
2. Choose what happens next:
   - **Approve** marks the to-do done.
   - **Needs more work…** lets you write what to change. The message goes to the same session and the to-do goes back to the agent.
   - **Drop it** marks the to-do dropped and offers to clean up the worktrees and branches. The sessions and their history are always kept.
3. After you approve, you can choose **Commit, push and open a pull request**. Anycon first asks you to confirm turning off "no push" for that session, which restarts the agent, then asks the agent to commit, push and run `gh pr create`.

You can also approve straight from the Inbox, without opening the review page.

## To-do states

A to-do has a state that only you set, so a running session never changes your list behind your back:

| State | Meaning |
| --- | --- |
| **Not started** | A new to-do |
| **In progress** | You are working on it yourself |
| **Done** | Finished. **Approve** sets this |
| **Dropped** | You won't do it. **Drop it** and **Dismiss** set this |

Once you hand a to-do over, Anycon also shows what its session is doing (**Agent is working**, **Waiting for your decision**, **Ready to review**). The **To-dos** page groups items by both: **Waiting for your decision**, **To review**, **In progress**, **Not started** and **Closed**, plus **Repeating** for repeating items. On a phone, swipe a row left to mark it done. On a desktop, press `E`.

## To-dos that agents add

An agent in a session that Anycon started can add a to-do with `anycon todo add`, and any agent connected through [`anycon mcp`](/docs/mcp/) can add one with its `add_todo` tool. These items are marked **Added by an agent** and wait in **Inbox** under **Later**. **Accept** puts the item on your list. **Dismiss** drops it, and you can still find it under **Closed**.

A node keeps up to 100 items waiting to be accepted. You can accept, change, close and delete items. A process that hides its origin, or any shell on a machine whose CLI is paired with the node, can add items that look like yours. See [Privacy and security](/docs/privacy/#agents-and-anycons-guardrails).

## Ask an agent to dispatch from a session

From Anycon 0.6.6, you can ask an agent in an Anycon session to run `anycon todo run <id>` to hand a to-do to an agent, or `anycon flow run <id>` to start a flow. Include the command and the to-do in your message. Anycon does not tell the agent about these commands.

The request must come during a turn started by a person. Flow and Twin sessions, the first turn of a session dispatched from a to-do, and ACP agents that use one process for all their sessions cannot make this request. The session's existing command approval rules apply. The new session or flow must use a mode that keeps approvals enabled.

The node records the person who started the turn and the originating session. For a single to-do dispatch, the new session appears under the originating session in the sidebar. An item waiting to be accepted remains in that state even after dispatch.

## Repeating to-dos

Set **Repeat** to **Every day**, **Weekdays** or **Every week** at a time, optionally every few minutes or hours within a window. The to-do becomes a template: at each time the node copies it into a new to-do. Times follow the node's clock. If the previous copy is still open, that time is skipped. **Run once now** makes a copy right away.

You hand over the copies, not the template. To have every copy handled automatically, give the template to [Twin](/docs/twin/).

## Use the CLI

```bash
anycon todo add "Update the install steps in the README" --project my-app
anycon todo ls
anycon todo run 3f2a
anycon todo history 3f2a
anycon todo done 3f2a
```

A unique prefix of a to-do's id is enough. `anycon todo ls` shows the ids.

| Command | What it does |
| --- | --- |
| `anycon todo add <title>` | Add a to-do. `--body`, `--project`, `--due`, `--repeat weekdays@09:00`, `--twin` |
| `anycon todo ls` | List open to-dos. `--all` includes done and dropped ones |
| `anycon todo run <id>` | Hand a to-do to an agent. `--agent`, `--mode`, `--local` for the project directory, `--allow-push`, `--dry-run` to print the first message without sending it |
| `anycon todo history <id>` | What happened: each dispatch, each report, your state changes |
| `anycon todo done` / `drop` / `reopen` / `rm <id>` | Close, reopen or delete a to-do |
| `anycon todo assign <id> me\|twin` | Choose who handles it |

Inside an agent session that Anycon started, `add`, `ls` and `history` work. `run` is available under the [conditions above](#ask-an-agent-to-dispatch-from-a-session). See [Use the CLI](/docs/cli/) for other commands.

## Where to next

- [Twin](/docs/twin/): give to-dos to Twin and let it decide what to do with each one.
- [Rules](/docs/rules/): write down how you want work done.
- [Sessions and approvals](/docs/sessions/): what permission requests, plans and questions look like.
- [Worktrees and changes](/docs/worktrees/): what happens to the branch an agent worked on.
- [Notifications](/docs/notifications/): get told when something lands in **Now**.
- [Run a flow](/docs/flows/) to give different steps of a to-do to different agents.

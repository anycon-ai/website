---
title: Twin
description: Give to-dos to Twin, and it decides what to do with each one and starts agent sessions in the projects you allow. It can't approve permission requests.
---

Twin runs inside the daemon on your node. You give it [to-dos](/docs/inbox-todos/). Whenever something changes, it looks at them, decides what to do with each one, and starts agent sessions to do the work in the projects you allow. You still answer the permission requests and review what comes back.

Twin is not a chat window. To ask it for something, add a to-do and give it to Twin. To see what it is doing, look at the to-do and the Twin page.

## What Twin does

Each time Twin wakes up, it sends the to-dos you gave it to a model, the judgment backend you configure, and gets back one decision per to-do:

| Decision | What happens |
| --- | --- |
| **Dispatch** | Twin starts a session for the to-do, the same way **Let an agent handle it** does, in a new worktree and with "no push, no PR" on. It can add a short note for the agent |
| **Ask you** | You get a question in **Inbox** and a notification |
| **Ask an advisor** | Twin asks the advisor backend, which can be a stronger model, then decides again |
| **Wait** | Nothing for now, for example while a session is still running |
| **Hand back to you** | The to-do is yours again, with Twin's reason |
| **Ready for review** | Twin thinks the work is done. The to-do goes to **Inbox** under **To review**, and you approve it |

It wakes about a minute after a change: a to-do given to it, one of its sessions finishing a turn or waiting for approval, your answer to its question. While it has work in progress it also looks every 30 minutes.

Twin can't:

- **Approve or deny permission requests.** Its sessions use the agent's unattended mode if the agent has one (for Claude Code, `auto`). Any request the agent still raises waits for you in **Inbox**.
- **Push or open pull requests.** Its sessions always run with the agent's "no push, no PR" option on. That is why Twin only works with agents that have the option. Claude Code does. Codex, Antigravity CLI and generic ACP agents don't.
- **Work outside the projects you allow,** or start more sessions and dispatches than you allow. By default that is 2 sessions at a time, always leaving at least one slot for you, and 10 dispatches a day.
- **Close a to-do as done.** You approve the result. The one exception is a repeating to-do you set to close automatically.
- **Touch to-dos an agent added** until you accept them.

If dispatching a to-do fails three times in a row, or one of its sessions shows no activity for 2 hours, Twin hands the to-do back to you.

## Before you start

- Anycon 0.4.1 or later on the node.
- Claude Code installed and signed in on the node, as the agent for Twin's sessions.
- A judgment backend for triage (step 1).
- The projects Twin should work in are Git repositories with at least one commit. Twin only starts sessions in worktrees.

## 1. Set up a judgment backend

In **Node settings → Twin → Judgement backends**, choose **Use Claude Code for judgement** if offered. Otherwise, choose **Add backend**, select an agent already signed in on this node, save the backend and select it as the **Triage backend**.

To configure it on the machine instead, open the config file.

```bash
anycon config edit
```

Add a backend and point Twin's triage at it. This one runs your local Claude Code once per call, with no tools, so it needs no API key:

```toml
[judge]
triage = "cc"
daily_calls = 20

[judge.backends.cc]
kind = "agent"
agent = "claude-code"
timeout = "10m"
```

`daily_calls` caps the calls per day for all judgment tasks together. Each wake that has to-dos to look at uses at least one. The `[judge]` section takes effect without a restart. Run `anycon doctor`: the `judge` line should show the backend as ready. To call a model API directly instead, see [Configuration](/docs/configuration/).

## 2. Choose where Twin may work

1. In the Web UI, open **Node settings → Twin**.
2. Under **Scope and budget**, tick the **Allowed projects**. Set **Agent** to Claude Code. **Model**, **Mode**, **Concurrent sessions** and **Daily dispatches** are optional.
3. Choose **Save scope**. The first save keeps Twin paused and runs a dry run, which shows what Twin would do and executes nothing.
4. Read the plan and choose **Do it this way**.

You should see the status **On** on the Twin page. If it says **Not configured**, it lists what is missing: projects or a triage backend.

From the CLI, the same thing is `anycon twin set --projects my-app,api --agent claude-code`. Twin starts as soon as it has projects and a triage backend, so run `anycon twin dry-run` first if you want to see the plan.

## 3. Give Twin a to-do

- When you add a to-do, set **Who does it** to **Give to Twin**.
- For a to-do you already have, open it and choose **Give to Twin**. **I’ll do it** takes it back.
- From the CLI: `anycon todo add "Bump the lint config to the new preset" --project my-app --twin`, or `anycon todo assign 3f2a twin`.

If the to-do has no project, Twin picks one of the allowed projects or asks you. To-dos an agent added have to be accepted first. A repeating to-do can be given to Twin too: then each copy goes to Twin.

About a minute later, the to-do's history shows Twin's decision and reason, and a link to the session it started.

## Follow what Twin does

Open **Twin** at the bottom of the left sidebar (on a phone, in the menu). For each node you see the status, today's wakes, dispatches and judgment calls, what Twin is working on and what waits for you, and the run history with every decision and its reason. The buttons:

- **Pause** stops new wakes and dispatches. Sessions already running carry on.
- **Resume** runs a dry run first and starts only when you choose **Do it this way**.
- **Look now** wakes Twin within about a minute.
- **Try a dry run** shows what Twin would do now, and executes nothing.

**Run history** groups runs by day, newest first. Expand a day to see its decisions. **Delete this day's runs** permanently removes all finished runs that started that day from the node, including any you haven't loaded. It keeps the current run. Deleted records drop out of the trend, but today's judgment-call budget stays the same.

**Questions.** When Twin asks you something, it shows up in **Inbox** under **Now**, with a notification. Answer there, and Twin wakes again. Questions don't expire. If you tick **Always do this** before you answer, Anycon opens the editor to turn your answer into a [rule](/docs/rules/).

**Taking over.** If you send a message in a session Twin started, the to-do shows **You took over** and becomes yours. Twin leaves it alone until you give it back.

**Pull requests.** If a session Twin started gets a pull request later, for example after you choose **Commit, push and open a pull request** on the review page, Twin also wakes when the checks fail, the pull request is merged or closed, or new reviews arrive. The daemon reads only the pull request's state with your local `gh`, never the text of reviews or comments.

## Use Twin across nodes

Twin on one node (A) can add to-dos on another node (B) and start sessions there, in the projects B opens to it. Both nodes must be on the same hub, and a hub you run yourself needs version 0.4 or later. On B, A's Twin is a restricted device that can only touch the to-dos it added and the sessions it started. B's owner sets what it may do, and by default nothing is open.

You need a browser paired with both nodes:

1. Open **Node settings → Twin** for A. Under **Use other nodes**, choose **Add**.
2. Pick B and choose **Connect**. If the two nodes are in different [spaces](/docs/spaces/), you're asked to confirm, because work and to-do text will cross that line.
3. Open **Node settings → Twin** for B. Under **Used by other nodes**, choose **Scope** next to A's Twin, open the projects it may use, and save.

To stop, choose **Disconnect** on A, then revoke A's Twin device under **Node settings → Devices** on B. If B should never be used this way, run this on B:

```bash
anycon config set twin.accept_links false
```

From the CLI, run `anycon twin link-code` on B, then `anycon twin link <code> --peer <B's node id>` on A, then `anycon twin set --requester <device> --projects my-app` on B. `anycon nodes` shows a node's id on a machine whose CLI is paired with it, and `anycon devices` on B lists A's Twin device.

## Use the CLI

| Command | What it does |
| --- | --- |
| `anycon twin status` | State, scope and today's usage |
| `anycon twin set` | Change the scope: `--projects`, `--agent`, `--model`, `--mode`, `--max-sessions`, `--daily-dispatches` |
| `anycon twin pause` / `resume` | Pause or resume. Running sessions carry on |
| `anycon twin dry-run` | Show what Twin would do now, without doing it. Uses one judgment call |
| `anycon twin wake` | Ask Twin to look now |
| `anycon twin runs` | Recent runs and each decision |
| `anycon twin questions` / `answer <id> <text>` | Open questions, and answer one |
| `anycon twin links` / `unlink <node>` | The nodes this node's Twin uses, and forget one |

## Guardrails, not isolation

> Twin's limits are guardrails, not a sandbox. "No push, no PR" matches command patterns, so a script that pushes gets through. Triage sends the to-dos you gave Twin, earlier results, its questions and your answers, and your active rules to the judgment backend: with an `agent` backend your local agent CLI sends them to its model provider, with an `api` backend the daemon sends them over HTTPS to the model service, outside the hub. Text injected into a to-do or a report can at most make Twin pick a wrong action for a to-do. It can't make Twin approve a permission request or change a to-do's text. See [Privacy and security](/docs/privacy/#agents-and-anycons-guardrails).

To turn off Twin for the whole node, run `anycon config set twin.enabled false` on the machine or switch it off under **Node settings → Twin**. Turning it back on from a paired device requires the node password.

## Where to next

- [Inbox and to-dos](/docs/inbox-todos/): review what Twin's sessions produce.
- [Rules](/docs/rules/): tell Twin and its agents how you want work done.
- [Configuration](/docs/configuration/): judgment backends and the `[twin]` settings.
- [Several machines and spaces](/docs/spaces/): group your nodes before you connect them.
- [Flows](/docs/flows/) follow the steps you choose when you start a run on a to-do.

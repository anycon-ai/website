---
kind: guide
date: 2026-12-15
cover: /blog/anycon-from-zero/cover.webp
coverAlt: A mini computer glows on a moonlit desk as someone checks their phone on the balcony.
title: "The complete Anycon guide: fix a bug from your phone, then put Twin on the morning shift"
description: "Take a cart bug from a failing test to a pull request without going back to your desk. Then give the weekday regression check to Twin."
---

A desktop workbench puts several coding agents in front of you. Anycon lets you run those agents on the same machine after you walk away from it.

Here's the acceptance test for this guide. Add a product to a cart. Remove it. There's still a little red 1 in the corner of the screen. You'll fix that on a branch, load the actual development build on your phone, and try to break it again before asking for a pull request. Then you'll turn the regression check into a weekday task.

![A command request opens in Inbox on a phone, with a different project in the background](/blog/anycon-from-zero/hero-en.webp)
*Example session in v0.6.7 · Approve the test command on your phone and check the result.*

**Contents**

For a first pass, stop after chapter 4. If you already have a paired machine, jump to chapter 3. If something goes offline, start with chapter 13.

1. [Where the code runs](#1-where-the-code-runs)
2. [Install and check three things](#2-install-and-check-three-things)
3. [Find your way around](#3-find-your-way-around)
4. [Fix a bug without touching the host](#4-fix-a-bug-without-touching-the-host)
5. [Capture, delegate, review](#5-capture-delegate-review)
6. [Give Twin the weekday check](#6-give-twin-the-weekday-check)
7. [Run your first flow](#7-run-your-first-flow)
8. [Turn a correction into a rule](#8-turn-a-correction-into-a-rule)
9. [Pick up development on another computer](#9-pick-up-development-on-another-computer)
10. [Put a second machine to work](#10-put-a-second-machine-to-work)
11. [Drive sessions from a CLI, another agent, or a script](#11-drive-sessions-from-a-cli-another-agent-or-a-script)
12. [Host your own hub](#12-host-your-own-hub)
13. [Troubleshooting by symptom](#13-troubleshooting-by-symptom)
14. [Command and UI cheat sheets](#14-command-and-ui-cheat-sheets)

## 1. Where the code runs

![Diagram showing the client, hub, daemon and who delivers the web code](/blog/anycon-from-zero/fig-1-en.webp)
*The hub relays traffic between the client and the node.*

This guide covers [Anycon v0.6.7](https://github.com/anycon-ai/anycon/releases/tag/v0.6.7). The [repository](https://github.com/anycon-ai/anycon) is licensed under Apache-2.0. The host can be an Intel or Apple silicon Mac, a Linux box running x86_64 or arm64 with glibc 2.35 or later, or an x64 Windows machine running Windows 10 version 1809 or later.

Think of a switchboard with two incoming calls. A background process on your workstation calls out to the hub. Your phone calls the same hub. The switchboard puts them in touch. The process is the daemon. A machine running one is a node. You don't need an inbound port on the workstation or a VPN client on the phone. You do need the workstation awake, connected and backed up.

A good way to decide whether to keep reading is to look at the last command you ran to reproduce a bug. Would it work in a fresh checkout in the cloud? If so, a disposable cloud environment might be fine. If it needs a local database, your GPU and a CLI you already authenticated, running on that machine saves you rebuilding the environment. If what you really need is to type commands yourself, use a terminal. If you prefer a full desktop workbench with a phone companion, that's another reasonable approach.

Here the browser is the client. You can browse files read-only and ask an agent to change them. Anycon doesn't provide a remote shell, code editor, issue tracker or shared team workspace.

Session history lives on the node. The daemon and client use Noise for end-to-end encryption. The hub relays ciphertext and sees metadata, including which devices connect, when, byte counts, device names and account identifiers. **The hub serves the Web UI code. Using it means trusting the hub operator.** For sensitive work, consider hosting the hub or using the CLI or SDK you install yourself. The model provider still receives the context your agent sends. The agent runs as your OS user. A workspace boundary is no substitute for an OS sandbox.

For now, skip the server setup. The public hub's free tier allows two nodes per account.

## 2. Install and check three things

![Diagram of installation, interactive setup and browser pairing, with the one-time code obscured](/blog/anycon-from-zero/fig-2-en.webp)
*Get the pairing code on the host and enter it in the browser.*

Start on the machine that has your code. Install an agent and sign in there as the user who will run the daemon. The examples use Claude Code. You can also use Codex for ordinary sessions. To follow the pull request exercise, pick a practice repository on GitHub where you can push branches. Have Git installed, the GitHub CLI signed in, and a working way to start the application. Keep production data out of the exercise.

Choose the installer for the host. These links follow the latest release, so check the result with `anycon version`.

macOS or Linux

```sh
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
```

Windows PowerShell

```powershell
irm https://github.com/anycon-ai/anycon/releases/latest/download/install.ps1 | iex
```

Open a fresh terminal and run the interactive setup.

```sh
anycon init
```

Accept the public hub and the default workspace, `~/anycon`. For the node name, use `mac-mini` if you want to paste the later examples unchanged. Review the summary, write the configuration and accept the offer to start the daemon now and at login. Choose to pair a browser. Leave the terminal showing the 16-character code while you open [hub.anycon.ai](https://hub.anycon.ai) in a trusted browser. Sign in by email and enter that code.

Each immediate subdirectory of the workspace is a project. Already have your repositories under a different root? Use the existing folder option in chapter 9. We'll call the project `shop`. For a separate worktree, the project directory should be the root of a Git repository with at least one commit. A repository you just initialized needs an initial commit first.

### Check the agent from the daemon's point of view

```sh
anycon agents
anycon doctor
```

Look for the agent in the first command's output. Check the version and authentication diagnostics in the second. A command that works in an interactive shell can still be missing from the environment the service inherited. Sort that out while you have a keyboard.

### Give the node a password

```sh
anycon passwd
```

Run this on the node. Enter at least eight characters twice. Nothing echoes. You'll use this password to unlock the node after signing in on a new device, handy when you can't reach an already paired browser. Someone with both your account and that password can add a device, so use a unique one.

### Send a test push to the right browser

![A conversation, an approval and a list of to-dos on a phone](/blog/anycon-from-zero/fig-3-en.webp)
*Conversation, approval and to-dos on a phone.*

On iPhone or iPad, open the hub in Safari, use Share and choose Add to Home Screen. Launch it from the new icon. Sign in and unlock or pair again if prompted. The home screen app may have separate storage, and that's the instance that can receive push notifications. On Android, use the browser menu to add the site to your home screen or install it.

![UI illustration of the Notifications page with Turn on push and Send test push](/blog/anycon-from-zero/fig-4-en.webp)
*UI illustration · Enable push first, then test it in the same browser.*

Open **Account settings → Notifications**. Select **Turn on push**, grant the browser permission and choose **Send test push**. Do this separately for each browser you use. The notification takes you to the request so you can inspect it before approving it.

Keep the service running. For the next chapter, close the desktop tab and use the phone.

## 3. Find your way around

![The project tree, chat, tool calls and an inline diff](/blog/anycon-from-zero/fig-5-en.webp)
*Select a session to inspect a tool call.*

A project answers “which directory?” A session answers “which conversation?” Open a project to start work. Open the original session to see what happened, including the command and output behind a collapsed tool call. You can have several sessions in the same project. Give parallel changes separate worktrees so you can review them independently.

![An expanded command and a completed item awaiting review](/blog/anycon-from-zero/fig-6-en.webp)
*An open request above an item awaiting review.*

If the question is “who's blocked on me?”, open **Inbox**. Start with **Now** for permission requests, questions and plans. Look under **To review** for results that need a decision. **To-dos** is where you put something you don't want to start yet. You can capture a sentence and decide who should do it later.

In a Git session, **Chat** gives you the conversation, **Changes** gives you the patch, and **Preview** gives you the running app. On a narrow screen, check the overflow menu. Open the node menu at the top of the sidebar and select **Manage nodes**. Tap a node’s name to open its home page or **Settings** on the same row for **Node settings**. On your phone, open the sidebar from the top left first. Notifications and appearance live under **Account settings**.

You'll only need the project, Inbox and those session tabs for the first fix.

## 4. Fix a bug without touching the host

![Diagram of the expected cart badge after adding an item, emptying the cart and adding it again](/blog/anycon-from-zero/fig-7-en.webp)
*The badge should disappear and then come back.*

Use a practice storefront with a cart. If you don't have the bug, ask the agent to make a small fixture on a practice branch. Give it an Add button, a Remove button and a badge. Have it deliberately skip updating the badge when the last item is removed, then commit the fixture on that branch. Start the fix from that commit. For a different project, substitute a visible regression with an equally short sequence of actions.

### Step 1. Set up a branch on your phone

Open `shop` and tap **New session**. Check the project above the message box. Open **Work in** beside it and choose **New worktree**. Set **Based on** to the branch with the bug. Leave **Branch** blank for an automatic name. The new directory might need its own dependencies. Ask the agent to follow the repository's setup instructions and check with you before touching credentials.

![UI illustration of New worktree, Based on, Branch and Permission mode in the session composer](/blog/anycon-from-zero/fig-8-en.webp)
*UI illustration · Start from the branch that contains the bug.*

Tap the sliders below the message box to open **Session options**. In **Agent and model**, choose Claude Code on the left and a model on the right. Back in **Session options**, adjust the **Thinking** slider if it appears. Set **Permission mode** to **Always Ask**. On desktop, use the toolbar below the message box.

![Claude Code model list and example usage on a phone, with the Thinking slider and Always Ask permission mode below](/press/en/picker-phone.webp)
*On a phone, the list closes when you pick a model. The bar under each logo shows how much you’ve used of the limit closest to running out. API key accounts don’t show these bars.*

New sessions and manual to-do dispatches preselect the last-used or default mode. If the node permits it, this can be a dangerous mode such as Claude Code’s **Bypass Permissions**. You’ll see a warning, with no further prompt when you send. Switching to a dangerous mode manually still requires confirmation.

Give the agent a stopping point. Here's a prompt you can adapt before tapping **Send**.

> Add a product, remove the last item, and look at the cart badge. The cart is empty but the badge still says 1. Write a failing test and show why it fails. Fix only this regression. Run the relevant tests, start the dev server in the background and tell me the port. Leave the changes uncommitted and don't push.

### Step 2. Inspect the first failure

Watch for a failure that actually demonstrates the problem. A missing dependency is a setup failure. A test expecting no badge and finding a 1 after the last removal is evidence for the fix. If the runner can't even start, ask the agent to resolve the setup problem and show the failing assertion before changing the implementation.

After a turn finishes, four or more consecutive thinking and tool steps collapse into a summary. Expand it, then open the test command to read the output. To keep every step visible, select **Account settings → Appearance → Tool steps → Show all**. Tap a screenshot in the conversation to open it and tap again to see it at actual size.

With Claude Code 2.1.332 or later you can send a correction while the tests are running. If the dev server is running as a background command, choose **Output** to check its port. **Stop** on that task ends just the server.

### Step 3. Decide what to allow

![UI illustration of Needs approval with the test command and approval choices from Claude Code](/blog/anycon-from-zero/fig-9-en.webp)
*Inside the session · Choose Allow to approve just this test run.*

An action outside the current mode's permissions can put the session in **Needs approval**. In **Inbox → Now**, check the node and full command. If the agent provides a working directory, check that path too. If it's the test invocation you expected, select Claude Code’s **Allow** to approve it once. If it wants to reset a database, decline and ask for a disposable fixture instead.

The agent supplies the choices. An action that's already allowed may run without prompting. If two paired devices have the request open, the first answer wins. There's no need to send a second approval from your desk.

### Step 4. Read the whole patch

![Changed files and the diff for one file](/blog/anycon-from-zero/fig-10-en.webp)
*Select a file to read its diff.*

In **Changes**, choose **Against base**. Read the test first. Does it remove the final item or just set a counter directly? Then check the change to the render path. A patch that makes the number transparent might fool a screenshot while leaving the stale badge in the document. Send that observation back to the same session.

**Uncommitted** is useful between edits. It will omit fixes the agent has already committed, so switch back to the full branch comparison before opening a PR.

### Step 5. Try the actual build

![The entry point to a storefront running in a session](/blog/anycon-from-zero/fig-11-en.webp)
*A sample storefront opened in Preview.*

Open **Preview** and select the **Port** the agent reported. Add one, remove it, add again. Now add a second item and remove just one. If the badge disappears after every removal, you've caught a second bug before it made it into the PR. Ask for that case in the test suite as well.

### Step 6. Ask for a commit, then a PR

In **Changes**, select **Ask agent to commit**. Wait for the commit, then choose **Create PR**. Both controls send messages to the agent. The second asks it to push the branch and run `gh pr create` against the base. Handle any permission requests and check the returned URL, target branch and test notes. Leave the practice PR unmerged.

You can stop here on day one. Next we'll save a follow-up without expanding the scope of that patch.

## 5. Capture, delegate, review

![UI illustration of the plus beside To-dos, with a one-line title followed by a note](/blog/anycon-from-zero/fig-12-en.webp)
*UI illustration · Put the task on line one and the checks below it.*

Open the phone menu and tap the plus beside **To-dos**. On desktop, press `C`. Write “Cover the cart count boundaries” on the first line. Add “Two down to one should show 1. Adding after emptying should show 1 again” below it. Pick `shop` and tap **Add**. If the previous fix isn't on the branch you'll start from, leave this on the list until it is.

![UI illustration of a project, work location, No push, no pull request and Hand over](/blog/anycon-from-zero/fig-13-en.webp)
*UI illustration · Check the project, worktree and push setting.*

Open the item and select **Let an agent handle it**. Choose Claude Code and a model. Check that **Permission mode** still says **Always Ask**. Keep the separate worktree and **No push, no pull request**. Expand the first message. Would someone who never saw the previous chat know what to test? Edit the note if necessary, then choose **Hand over**.

The guard checks command forms. A push buried in a script can get past it. An agent without the option requires you to uncheck it before dispatch. For this exercise, pick an agent that supports it and keep the guard on.

![UI illustration of the review page with Result, the patch and the three decisions](/blog/anycon-from-zero/fig-14-en.webp)
*UI illustration · Read the patch alongside the result.*

Under **Inbox → To review**, choose **Open the review page**. Compare **Result** with the tests in the diff. Each decision has a different effect.

- **Approve** marks the item done. To send it upstream, choose **Commit, push and open a pull request** afterward. If the push guard is on, you'll be asked to turn it off. That restarts the agent process before the request goes out.
- **Needs more work…** sends your feedback back to the same session. Ask for a specific missing assertion and review the next version.
- **Drop it** closes the item as something you won't do. Check for work worth saving before accepting any cleanup of the worktree and branch. The session record stays.

Keep that capture form in mind. Next you'll give it a schedule and an owner.

## 6. Give Twin the weekday check

![Diagram of a weekday copy appearing at nine on the node clock, followed by a Twin decision and human review](/blog/anycon-from-zero/fig-15-en.webp)
*The copy appears at nine. The lower row follows the dispatch case.*

“Keep the cart working” is a poor recurring assignment. Try a job with a finite result. “Run the cart regression tests. On failure report the first failing case, expected value and actual value. Don't edit the code.” Start with a single project and a report you can verify quickly.

### Give Twin a way to make decisions

Back on the node, make sure Claude Code is signed in and the repository supports worktrees. Run `anycon config edit`. Merge these settings into `config.toml`. If a table already exists, edit it in place so you don't declare it twice.

```toml
[judge]
triage = "cc"
daily_calls = 20

[judge.backends.cc]
kind = "agent"
agent = "claude-code"
timeout = "10m"
```

Save and check the `judge` entry in `anycon doctor`. This section reloads without restarting the daemon. Each triage call in this setup invokes the local Claude Code CLI without tools. Assigned text, earlier results and applicable rules can reach the model provider. Leave credentials out of the assignment.

### Budget decisions and sessions separately

![UI illustration of Allowed projects, Concurrent sessions, Daily dispatches and Save scope](/blog/anycon-from-zero/fig-16-en.webp)
*UI illustration · Start with one project and a limit of one in each field.*

Open **Node settings → Twin**. In **Scope and budget**, select only `shop` under **Allowed projects**, and pick the local Claude Code. Twin can currently dispatch only to this agent and cannot use mirrored agents. Set **Concurrent sessions** and **Daily dispatches** to one each for this first pass. Choose **Save scope**.

The configuration above allows twenty calls per day across judgment tasks. One call might result in a question and no dispatch. A dispatch can start a session that runs for a while. The three controls limit different resources, so hitting one limit doesn't tell you how much of the others is left.

The first save leaves Twin paused and does a dry run. With no assigned work, that first plan may be empty. Keep it paused while you add the check. Choose `shop`, set **Repeat** to **Weekdays** at 09:00 and select **Give to Twin** under **Who does it**. Choose **Add**. On an existing template, check **Each copy** for **Goes to Twin**. For a copy today, use **Run once now**.

![UI illustration of a weekday template, today's copy and its assignment to Twin](/blog/anycon-from-zero/fig-17-en.webp)
*UI illustration · The template on the left produces the copy on the right.*

Open **Twin** and choose **Try a dry run**. Read the proposed action and reason. A dry run doesn't perform the action. When you're happy with the scope, choose **Resume**, inspect the preview it runs and select **Do it this way**. Close out today's copy after review. If the previous copy is still open when the next occurrence comes around, that occurrence is skipped.

At nine by the node's clock, the node creates a copy. Twin wakes about a minute after a change and decides what to do. It can start a session, ask a question, wait or return the item to you. If no branch appears, look at **Run history** by day. Read the decision before increasing a limit.

![UI illustration of Run history grouped by day, showing decisions, dispatches and questions](/blog/anycon-from-zero/fig-18-en.webp)
*UI illustration · Two judgment calls, one dispatch and one question.*

Twin can't approve or deny permission requests. It starts sessions with the push and PR guard on. The agent's own mode may handle some actions automatically. Requests it actually raises still go to you. Review the result in Inbox. To take back an item, choose **I’ll do it**.

Let one occurrence finish before adding more. The next chapter is for jobs where you'd rather specify the steps yourself.

## 7. Run your first flow

![Diagram of a plan gate, a build and review loop for each accepted item, and a final review](/blog/anycon-from-zero/fig-19-en.webp)
*Approve the plan before work begins on individual items.*

Suppose the next change has to work for keyboard and screen reader users too. You want a chance to edit the acceptance criteria before anyone starts building. Add an ordinary to-do asking for cart quantity changes to be announced without changing the existing keyboard behavior.

Configure a Git author name and email on the node first. The daemon commits checkpoints in a dedicated worktree. The built-in template reviews with a model. Add an explicit check step to a custom flow if a command must run.

1. Choose **Let an agent handle it** and select a project that can create worktrees. For a repeating item, open a copy. The template itself can't start a flow.
2. Under **Which flow to use**, replace **Single session** with **Plan, build, review**. Choose an agent and model for **Planner**, **Builder** and **Reviewer**. Try a different agent for review if you have one. Review **Rules given to the agent** and check each role's push guard. If a role lacks it, you must accept that explicitly or change the agent.
3. Check **Dispatch limit** and set a **Deadline** if you need one. The template's estimate of 74 dispatches includes one plan, up to twelve items with three rounds each of building and reviewing, and one final review. Set a lower limit for a small exercise. Once it's exhausted, no new steps start.
4. Choose **Start flow**. Open **Flow runs** on the item to see the current step and how many sessions have been dispatched.

![UI illustration of an editable plan and its acceptance criteria above Approve and continue](/blog/anycon-from-zero/fig-20-en.webp)
*UI illustration · Describe a result you can test.*

Under **Inbox → Now**, replace “support screen readers” with “removing the last item announces an empty cart without reading the old count.” Remove any unrelated redesign. Choose **Approve and continue**. Items run in order. A failed review feeds feedback into the next build attempt. The final review can still report unfinished work. Inspect the conclusion and patch under **To review**.

A person starts a flow on a to-do. There's no schedule for starting the flow. Skip the flow editor for now and use the built-in template.

## 8. Turn a correction into a rule

![UI illustration of Record as a rule and Always do this leading to the rule editor](/blog/anycon-from-zero/fig-21-en.webp)
*UI illustration · Both paths let you edit the rule.*

A test command is about to use the wrong database. On the request card, choose **Record as a rule**. Rewrite the suggestion as “Use the test database for cart integration tests. Ask if its connection settings are missing.” Under **Applies to**, choose `shop` and save. The request itself still needs your answer.

For a question from an agent or Twin, you can reply and check **Always do this**. The editor opens after the answer succeeds. Suppose you replied “hide it.” Make the rule stand on its own by writing “Hide the cart badge when the cart is empty.” Otherwise someone working on a zero balance might follow an instruction you meant for the cart.

You can also use **Twin → Rules → Add a rule**. Agent suggestions need confirmation. Active rules go into the system prompt of sessions dispatched from to-dos. For sessions you start manually, turn on **Rules in sessions you start yourself** under **Node settings → Limits** if you want them. It's off by default. Treat a rule as an instruction, never as an access control.

Start with one project rule. Next you'll reach that same project from a different computer.

## 9. Pick up development on another computer

![UI illustration of Empty project, Clone from Git and Existing folder under New project](/blog/anycon-from-zero/fig-22-en.webp)
*UI illustration · Cloning a repository on the selected node.*

Open the same hub on another trusted computer. Sign in, then pair or unlock the node. Check its name before selecting **New project**. You're choosing a location on the host.

- **Empty project** creates a directory. Enter a **Name**, keep **Initialize a Git repository** checked if you want Git, and select **Create**. Ask the agent to create and commit the first files before you request a worktree.
- **Clone from Git** takes a **Repository URL**. Choose **Clone**. Authentication uses the node's SSH setup or Git credential helper. If a private clone fails, check repository access on the node before changing anything in the browser.
- **Existing folder** lets you navigate to a directory, choose **Select this folder**, confirm the name and select **Link folder**. The node's `workspace.link_roots` controls what can be linked. The default covers your home directory. Hidden folders require explicit configuration.

Have the agent start the dev server inside the session. The public hub supports Preview. The page travels over its own end-to-end encrypted tunnel, so the development port doesn't have to face the internet. The Web UI trust caveat from chapter 1 still applies. If you see **No ports yet**, check that the process is running. macOS and Linux use `lsof` for discovery. On Windows, have the session's agent launch the service itself.

![A terminal session started with anycon new](/blog/anycon-from-zero/fig-23-en.webp)
*Start a session and read the reply in the terminal.*

Prefer a terminal on this second computer? Install the CLI there. You don't have to initialize another node. The following assumes your host is named `mac-mini`. Follow the interactive account prompts, choose password access, and verify the project before starting a read-only investigation.

```sh
anycon connect https://hub.anycon.ai
anycon projects --node mac-mini
anycon new --node mac-mini --project shop --agent claude-code "Locate the cart tests. Report paths only."
```

Protect the client keys on this computer. It's now a paired device. Avoid leaving persistent access on a shared machine.

A new client doesn't require another development host. Skip the next chapter if one node is enough.

## 10. Put a second machine to work

![Diagram with the agent on A, files and command tools on B, and a separate test runner on C](/blog/anycon-from-zero/fig-24-en.webp)
*The agent runs on A, the project lives on B and C runs the check.*

Check your hub's node quota first. The public hub's free plan covers two nodes, so using all three machines in the diagram takes a hub you run yourself. Set up the other host under a different name on the same hub. Pair both with the same account. Decide what should cross the boundary before you connect anything else.

**For a shorter list, use a space.** Set **Group** under **Node settings → Limits**. Give related nodes the same value, such as Home. Selecting the space filters Inbox, To-dos, the session tree and search. It doesn't give either machine access to the other.

**For an agent signed in on A and a project on B, use a mirror.** Both nodes should be online and paired with your browser. On B, open **Node settings → Mirror**, select **Add**, pick A and choose **Connect**. Enter B's password. On A, locate the mirror device under **Devices** and edit **Scope**. A fresh connection grants nothing. Select the agents and models you intend to share, set concurrency and daily message limits, and save.

Start a session on B using the mirrored agent. Its process and provider login live on A. File operations and command tools run on B, and you approve on a device paired with B. Files and Git history can be read by the agent on A. Content can reach A's model provider. Only connect machines you trust.

![UI illustration of Use other nodes on A and Used by other nodes on B, with project scope granted by B](/blog/anycon-from-zero/fig-25-en.webp)
*UI illustration · A connects and B sets project scope.*

**For delegation from A's Twin to B, use a Twin link.** On A, go to **Node settings → Twin → Use other nodes** and add B. Connect, then set **Scope** on B under **Used by other nodes**. B chooses which projects to expose. A's Twin can work only with items it created and sessions it started there.

**For a test that must run on Linux host C, use a remote check.** Link B and C as above. C needs a local copy of the repository added as a project, including the run's base commit. Use a dedicated test node only if you trust B and its paired devices. This code runs as C's daemon user, outside agent approval and sandbox controls. A test can execute arbitrary code from B.

The example assumes the project on C is called `shop`, its test command is `npm test`, and B's mirror device is named `work's mirror`. Verify all three before running these commands on C.

```sh
anycon flow check set shop test -- npm test
anycon config set mirror.checks true
anycon mirror set-scope --requester "work's mirror" --check shop:test
```

The last command replaces the check list. Repeat `--check` for every existing grant you intend to retain. Start a flow on B with a check named `test`, selecting C and `shop` for that step. Commits after the base travel to C for execution in a temporary worktree. The tail of the output returns to B. If C lacks the base, fetch it on C before resuming.

Leave remote checks off until you need them. The next chapter only requires one node.

## 11. Drive sessions from a CLI, another agent, or a script

![Diagram of an external planner creating a worker through MCP while approvals go to a person](/blog/anycon-from-zero/fig-26-en.webp)
*A person handles the worker’s permission request.*

On the host, start a session and follow up. The terminal prints a session ID and streams the response. Press `v` to inspect a long permission request before answering. Here `last` means the most recent session. Substitute the printed ID if another session may have started in between.

```sh
anycon new --project shop --agent claude-code "List cart tests without editing files"
anycon send last "Which assertion is missing for the final removal?"
```

To delegate from another agent, use a Claude Code instance started outside Anycon as the planner. Register the stdio server on the host.

```sh
claude mcp add anycon -- anycon mcp
```

Ask the planner to locate `shop` with `list_projects`, use `create_session` to assign a worker the missing coverage investigation, and fetch the findings with `read_session`. Use `send_message` for follow-ups. The MCP server offers no approval tool. When it runs inside an agent launched by Anycon, nested creation, sending and cancellation are blocked by default. That's why this example starts outside.

For a script, use Node.js 20 or later or Bun and run `npm install @anycon/sdk`. The SDK pairs separately by code. Save the following as `status.mjs`. Run `anycon pair` on the node and pass the fresh code as the first argument to `node status.mjs` once. On later runs, omit the argument.

```js
import { pair, connect } from '@anycon/sdk'

const hub = 'https://hub.anycon.ai'
if (process.argv[2]) await pair(hub, { code: process.argv[2], name: 'status' })
const node = await connect(hub, { node: 'mac-mini' })
try {
  await node.waitOnline()
  console.log(node.online)
} finally {
  await node.close()
}
```

This checks connectivity without creating a session. Stick with the CLI until you need a program to consume the result.

## 12. Host your own hub

![Diagram showing HTTPS at the reverse proxy, HTTP to the container and a persistent volume at /data](/blog/anycon-from-zero/fig-27-en.webp)
*The proxy terminates TLS. The hub stores data on the mounted volume.*

Pick a domain reachable from the node and your devices. Prepare DNS, a certificate and a reverse proxy. This example assumes the proxy runs on the same host. Replace the public URL with your own. It binds the published port to loopback and pins the release.

```sh
docker run -d --name anycon-hub -p 127.0.0.1:8900:8900 -v anycon-data:/data \
  -e ANYCON_PUBLIC_URL=https://hub.your-domain.com ghcr.io/anycon-ai/hub:0.6.7
docker logs anycon-hub
```

Store the admin token printed once at first startup securely. The container speaks HTTP. Terminate TLS at the proxy and forward WebSocket connections. For a fresh node, supply the new address during `anycon init`, open that address in a browser, sign in with the admin token and pair. Preview requires an additional domain with wildcard DNS and a certificate. Check the [deployment guide](/docs/self-host/) for proxy configuration, [backup and upgrades](/docs/hub-operations/).

Leave migration for later. If the new connection doesn't come up, use the next chapter to locate the failing link.

## 13. Troubleshooting by symptom

![Diagram starting with anycon doctor and branching into the service, agent, hub and device checks](/blog/anycon-from-zero/fig-28-en.webp)
*Start with the diagnostics and follow the symptom.*

Run `anycon doctor` on the node. Check `anycon service status` and inspect recent output with `anycon logs`. Look for private paths, project names and error text before sharing logs. The last column points to the exact heading in the documentation.

| Symptom | Likely cause | First move | Source |
|---|---|---|---|
| The shell can't find the installed binary | The terminal inherited the old PATH | Reopen it and follow the installer's PATH instructions if needed | [Troubleshooting § anycon: command not found](/docs/troubleshooting/#anycon-command-not-found) |
| The daemon isn't running | Service missing or stopped | Check status, then use `anycon service install` if missing or `anycon service start` if stopped | [Troubleshooting § The daemon isn't running](/docs/troubleshooting/#the-daemon-isnt-running) |
| Closing a Mac makes it disappear | The host went to sleep | Wake it, check the sleep diagnostic and review system settings | [Troubleshooting § The Mac goes to sleep](/docs/troubleshooting/#the-mac-goes-to-sleep) |
| An agent you just installed is missing | Detection is stale | Run `anycon agents --refresh` and check the login shell path | [Troubleshooting § An agent is missing or not installed](/docs/troubleshooting/#an-agent-is-missing-or-not-installed) |
| Agent authentication fails | Different service user | Sign in as the daemon user and refresh detection | [Troubleshooting § The agent isn't signed in](/docs/troubleshooting/#the-agent-isnt-signed-in) |
| A fresh code fails | Five minutes passed, the code was used, or a newer one replaced it | Run `anycon pair` and use only the latest code | [Troubleshooting § The pairing code expired](/docs/troubleshooting/#the-pairing-code-expired) |
| Too many attempts | Code entry was rate limited | Wait a minute and generate a new code | [Troubleshooting § Too many attempts](/docs/troubleshooting/#too-many-attempts) |
| A second machine won't pair | A device, node or daily pairing limit was reached | Inspect **Account settings → Quota** before removing anything | [Troubleshooting § The account has reached a limit](/docs/troubleshooting/#the-account-has-reached-a-limit) |
| Remote clients fail but local commands work | The hub may be down | Use the local CLI socket on the host until service returns | [FAQ § What if the hub goes down?](/docs/faq/#what-if-the-hub-goes-down) |
| Only some projects are unavailable | An external drive is disconnected or unresponsive | Keep working on other drives. Projects reappear within seconds of reconnecting the drive | [A workspace disk is unavailable](/docs/troubleshooting/#a-workspace-disk-is-unavailable) |

If the primary workspace is unavailable, you can still start a temporary session without a project. Files go next to the data directory, under `~/.anycon-scratch/` by default. Existing sessions stay where they started. You cannot convert a fallback session into a project directly, even after reconnecting the drive. Copy the files you want to keep into a project.

Skip reinitialization while you're still diagnosing. Keep the next two tables handy.

## 14. Command and UI cheat sheets

![Quick reference card with terminal commands and Web UI paths, transcribed below](/blog/anycon-from-zero/fig-29-en.webp)
*[Open the full-size reference card](/blog/anycon-from-zero/fig-29-en.webp)*

| Job | Command |
|---|---|
| Initialize a node | `anycon init` |
| Find installed agents | `anycon agents` |
| Set a password or pair another device | `anycon passwd` or `anycon pair` |
| Diagnose and check the service | `anycon doctor` and `anycon service status` |
| Connect a second computer | `anycon connect https://hub.anycon.ai` |
| Start work on the host | `anycon new --project shop --agent claude-code "List tests"` |
| Follow up on the latest session | `anycon send last "What's missing?"` |
| Launch the server for an MCP client | `anycon mcp` |

| Goal | Path |
|---|---|
| Open node settings | Node menu → Manage nodes → Settings |
| Link a checkout | New project → Existing folder → Link folder |
| Start a separate branch | New session → Work in → New worktree |
| Pick a model and check usage | New session → Agent and model |
| Answer a request or inspect a result | Inbox → Now or To review |
| Review the whole branch | Changes → Against base |
| See the running build | Preview → Port |
| Check push delivery | Account settings → Notifications → Send test push |
| Preview Twin's decisions | Twin → Try a dry run |
| Start from a template | Let an agent handle it → Which flow to use → Plan, build, review |

For a first session, close the desktop tab and verify one real change from your phone. The extra hosts and private hub can wait.

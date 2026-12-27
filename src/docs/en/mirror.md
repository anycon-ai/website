---
title: Use an agent from another machine
nav: Mirroring
description: Connect two nodes, limit which agents they share, and run a flow check on another machine.
---

Your code is on a machine without an agent. With mirroring, you can keep the project there and use an agent already signed in on another machine.

- **A, the agent node** (`mac-mini`), runs the agent under its own login.
- **B, the project node** (`work`), owns the session. Its daemon runs the file tools and commands in the session's working directory. Answer permission requests on a device paired with B.

## Connect the nodes

Both [nodes](/docs/how-it-works/) must be online under the same account on the same hub. [Pair this browser](/docs/devices/) with both. For setup through the hub, have B's node password ready.

1. On B, open **Node settings → Mirror → Add**. Select `mac-mini` and choose **Connect**. Enter B's password. If sharing or using agents is off, check **Limits** on the corresponding node.
2. On A, open **Devices** in node settings. Find the new mirror device and open **Scope**. Initially it has access to nothing.
3. Select local agents and allow all their models or a subset. Set simultaneous session and daily message limits. Save the scope.
4. On B, start a [session](/docs/sessions/) or hand a to-do to an agent. Look for **Mirror** and the node name in the agent picker. If the entry is disabled, check the reason, A's scope and connectivity.

From a terminal, run `anycon mirror link-code` on A. Run the command it prints on B within ten minutes. Keep the code secret. Use `anycon mirror devices` on A to find the device. For example, if B's device is named `work's mirror`:

```bash
anycon mirror set-scope --requester "work's mirror" --agent claude-code
anycon mirror scope --requester "work's mirror"
```

## Choose who approves commands

Reads, searches and diffs need no approval in any mode. The agent can read files in the session directory except inside `.git`, and Git history reachable from the current commit, including deleted content.

| Mode on B | Edits and commands |
| --- | --- |
| **Ask for permission** | Ask before both. |
| **Accept edits automatically** | Ask before commands. |
| **Allow everything** | Ask before neither. |
| **Auto** | Accept edits and run commands cleared by the reviewer on A without asking you. |

**Trust the reviewer on mac-mini** is off by default for each link. Enable it on B under **Mirror**, confirming with B's password, or run `anycon mirror trust mac-mini` locally on B. **Auto** also requires a reviewer on A (Claude Code 2.1.333 or later). To withdraw trust, turn the switch off or use `anycon mirror trust mac-mini --off`. Change existing Auto sessions to another mode before sending again.

> B cannot verify A's review. If A is compromised, it can run commands on B during an active Auto turn as B's daemon user, without your approval or a sandbox. The reviewer is a guardrail, not isolation.

## Give a flow role to a mirrored agent

Start a [flow](/docs/flows/) on B. Choose the agent marked **Mirror** for a role such as **Reviewer**. In `anycon flow run` the corresponding option is `--role reviewer=claude-code@mac-mini`.

Compare remaining turns on A with the run's dispatch bound. One run can start many mirrored sessions. Without Auto, mirrored roles ask before each edit and command. If A disconnects or refuses a step, the run pauses without substituting another agent. Check for a retry time, correct the scope or quota if needed and resume on B.

## Run a check on another machine

A remote check runs the command on the other machine, unlike shell commands in a mirrored session. Call this node C. Link B to C as above. C needs a local clone registered as a project with the run's base commit already present. Remote checks are off and the allowed list is empty by default.

> A check runs as C's daemon user outside agent approval and sandboxing. Once enabled, anyone controlling B or a paired device on B can run arbitrary code on C within that scope.

1. On C itself, define the command, enable checks and allow the device. Replace the example project and device names. Repeat `--check` for every entry you want to keep. It replaces the entire list.

   ```bash
   anycon flow check set my-app test -- npm test
   anycon config set mirror.checks true
   anycon mirror set-scope --requester "work's mirror" --check my-app:test
   ```

2. On B, start a flow with a check named `test`. Choose C and `my-app` for that step. The CLI option is `--check verify=linux:my-app` for step ID `verify` and node `linux`. B sees the check name and result, not C's command line.
3. If C lacks the base commit, fetch it there yourself and resume. To revoke access, narrow the device's scope on C. **Turn off remote checks** stops active checks for all devices. Only C's local operator can re-enable them or expand access.

## What crosses the connection

**B's content reaches A and is sent to the model provider under A's login**: the files that were read, command output, project instructions (`CLAUDE.md` / `AGENTS.md`), the system prompt addition (including injected rules), user messages, and B's operating system, shell, working directory path and current branch enter the agent process on A, are written to the agent's own session records on A's disk (where they are kept and for how long is up to the agent), and are sent to the model service this agent is logged in to on A. In the other direction, the agent's errors, notices and questions on A enter B's session history unchanged and may contain A's local paths and user name.

The commits made after the run’s base (by agents or people) travel to C as a git bundle over the encrypted channel, are imported into C’s repository under a dedicated ref, checked out in a temporary worktree and removed afterwards; the git objects stay on C until C’s garbage collection removes them, and until then C’s owner and processes on C can read them. C does not contact any remote for B. The tail of the output (up to 8 KiB) goes back to B, is stored there and can enter later agents’ prompts; it may contain C’s paths, user name or environment values. The hub additionally sees the sizes and timing of the bundle chunks.

## Disconnect and limits

- On B, choose **Mirror → Disconnect** or run `anycon mirror unlink mac-mini`. History remains but those sessions cannot continue. Revoke the device separately under **Devices** on A. Revocation interrupts running sessions and breaks B's links to all agent nodes because B shares a device identity across links.
- You can share Claude Code 2.1.332 or later, Codex, and OpenCode 2. Anycon checks the settings Codex and OpenCode apply at launch and refuses to start the session if those settings fail its checks. A future Codex version could add a tool that the check does not cover. **Mirrored Codex can read image files on A** if it knows the path. Leave it out of scope if that matters.
- [Twin](/docs/twin/) cannot dispatch mirrored agents. Each shell command starts fresh. Background commands are unavailable. Even on a LAN the hub must be reachable. Traffic is end-to-end encrypted. The hub sees metadata including pairing, message sizes and timing. See the [privacy model](https://github.com/anycon-ai/anycon/blob/main/docs/privacy.md).

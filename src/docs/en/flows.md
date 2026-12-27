---
title: Run a flow on a to-do
nav: Flows
description: Choose agents to plan, build and review a change, approve the plan, and inspect the result in Inbox.
---

Use a flow when you know which steps a [to-do](/docs/inbox-todos/) should go through. [Twin](/docs/twin/) decides how to handle the items you give it. With a flow, you choose the steps and decide when to start each run. There is no schedule.

## Start a run

You need an online [node](/docs/how-it-works/), an available [agent](/docs/agents/) and a Git [project](/docs/projects/) with a commit and a working Git identity. The daemon, the service running on the node, creates a separate [worktree](/docs/worktrees/) and commits checkpoints on the run branch.

1. Open a to-do and choose **Let an agent handle it**. Choose the project. For a repeating to-do, open a copy, not the template.
2. Under **Which flow to use**, change **Single session** to **Plan, build, review** under **Built-in templates**. Saved flows appear under **Your flows**.
3. Choose an agent and model for **Planner**, **Builder** and **Reviewer**. The template prefers a different agent for review when possible. You can also choose a [mirrored agent](/docs/mirror/).
4. Review **Rules given to the agent** and check each role's push permissions. If an agent lacks the guardrail against pushing and opening pull requests, you must explicitly accept that for the role. The daemon itself never pushes.
5. Check **Dispatch limit** (1–10,000) and optionally set a **Deadline**. Select **Start flow**. Open **Flow runs** on the item to see the current step, sessions and dispatch count.

**Up to 74 dispatches** is the template's upper bound before extra attempts you authorize. It counts one planning session, up to 12 items × 3 rounds × 2 sessions, and one final review. You can set a lower limit. Reaching it or the deadline stops new steps.

## Approve the plan and review the result

1. The planner reads the goal and code. Each proposed item says what to do and how to tell when it is done.
2. A gate waits for you in **Inbox → Now**. Edit or remove items, then choose **Approve and continue**. You can also stop the flow. Other gates may ask for confirmation or an answer that later steps will receive.
3. The builder works on one approved item at a time. The reviewer checks its changes against **Done when**. If changes are needed, the next build session gets the review notes. Each execution starts a fresh session. Planning and review steps discard workspace changes.
4. The planner checks the whole result. Even **Work remains** ends the run. Open **Inbox → To review**, read the report and inspect the changes before accepting them.

The built-in review is a model's opinion. The template includes no test command. A gate also doesn't answer an agent's permission requests. Answer those separately in [Inbox](/docs/inbox-todos/).

## Pause, take over or resume

**Pause run** lets the current turn finish. **Cancel run** ends the run and leaves changes on its branch. To take over, send a message in the current session or cancel its turn. This pauses the run and cancels a scheduled usage retry. Choose **Resume run** when ready. A normally completed session supplies its result. A cancelled turn makes the step start over.

| Why it stopped | What to do |
| --- | --- |
| Dispatch limit or deadline | Raise the limit, extend the deadline or remove it. |
| Loop reached its limit or stopped making progress | Choose **Run one more round** or **Leave the loop and continue**. The latter skips the unmet condition. |
| Node out of daily dispatches | Raise the daily limit or wait until the next local day, then resume manually. |
| Agent usage limit | Look for an automatic resume time. With a reset within 24 hours, the run resumes a minute after reset. A later reset needs you. Without a reset time, or when rate limited or overloaded, retries wait 5, 15 and 60 minutes, then stop. |
| Invalid output or Git error | Read the step and session, fix the cause and resume to retry. |

A usage retry continues in the same session without another dispatch. You can resume early. Check the to-do for pauses you initiated and scheduled retries. Gates and pauses that need your help also appear in **Now**.

## Make your own flow

1. Open **Twin → Flows**. On the node where you want to save the flow, choose **New from this** under a read-only template in **Built-in templates**.
2. Open a role or step to edit it in place. Use **+** between steps to insert one. Dashed cards wait for you. Set round and item limits in the headers of loops and lists. **More** shows additional fields.
3. Check the validation bar at the bottom. Complete fields marked **To fill in** and fix entries marked **Needs changes**. Save the flow and look for it under **Your flows**. Runs already in progress keep their original steps.

To start another way, choose **New flow**, select a node and pick **Start from blank** or **Draft from a sentence**. Drafting sends your description to the node's judgment backend. Select a project to include its check names. Review the draft before saving.

- Define roles, then add steps in order. Give an agent instructions and declare outputs for later steps. Put a **Wait for a person** step before acting on a generated list.
- Use **Loop** with a stop condition and round limit, **For each** with a bounded list, or **Branch** to take the first matching path.
- **Parallel** and concurrent **For each** work in separate worktrees and merge in order. Keep gates outside parallel work. On conflict, let a role resolve it, fix the listed files in the indicated worktree and stage them, or drop that part's changes.
- **Judge** asks the configured backend to choose a value and explain it. Drafting costs up to two calls. The daily call budget is shared with Twin and rule extraction.
- **Check** runs a named command. Use its pass or fail result in a branch or loop. A failing test alone doesn't stop the flow.

## Define a check on the machine

Only the machine owner can define or remove commands locally. For a project called `my-app`, run these on its node:

```bash
anycon flow check set my-app test -- npm test
anycon flow check ls --project my-app
```

Choose `test` in a check step. Verify the command and time limit before starting. The default timeout is ten minutes. You can also [run checks on another node](/docs/mirror/).

> Checks run as the daemon user, outside the agent's approval system and sandbox. A test may execute code the agent just wrote. A paired device can start a flow that runs it.

## Ask an agent to start a flow

In a session started by Anycon, name the `anycon flow run` command in your message and specify the to-do and flow you want. The node records who started the turn and which session made the request. The session's own command approval rules apply. See [when a session can dispatch a to-do or start a flow](/docs/inbox-todos/#ask-an-agent-to-dispatch-from-a-session).

## Limits and privacy

A to-do can have one unfinished run and at most 20 runs in total. The node defaults to 100 dispatches per local day and two simultaneous slots across flows. Checks also use slots. **Pause all runs** blocks new runs and steps. Inspect the settings and recent runs with:

```bash
anycon flow config
anycon flow ls
anycon flow runs
```

These are guardrails, not isolation. Discarding changes cannot undo network calls or writes elsewhere. Upstream output can influence later prompts. The run branch can include any unignored files left in the worktree. Clean up the worktree yourself after reviewing it.

Flow content travels over Noise. The hub sees only metadata. Judgment and drafting can send the to-do, referenced outputs or your description to the configured backend. With an `api` backend the daemon sends them directly to the model service, outside the hub. See [Privacy and security](/docs/privacy/) and the [CLI reference](https://github.com/anycon-ai/anycon/blob/main/docs/spec/cli.md#311-anycon-flow).

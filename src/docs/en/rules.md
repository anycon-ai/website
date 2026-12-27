---
title: Rules
description: Write down how you want work done, so the sessions you hand to-dos to start with it in their system prompt. Rules an agent proposes do nothing until you confirm them.
---

A rule is one or two sentences about how you want agents to work, such as "Write the failing test first, then the fix" or "Don't add dependencies without asking me". Anycon puts your active rules into the system prompt of the sessions you hand [to-dos](/docs/inbox-todos/) to, so you don't have to repeat yourself in every task.

## Where rules apply

- **Sessions opened for a to-do.** Every session started with **Let an agent handle it**, `anycon todo run`, or by [Twin](/docs/twin/) gets the active rules in its system prompt. Twin also reads your active rules when it decides what to do.
- **Agent steps in a flow.** The Web UI shows the active rules before you start a [flow](/docs/flows/). Each step’s session gets the rules active when that step starts, so edits during a run can reach later steps.
- **Sessions you start yourself** get them only if you turn on **Rules in sessions you start yourself** in **Node settings → Limits**. It is off by default.
- **Agents without a system prompt**, such as generic ACP agents, don't get rules. The dispatch dialog tells you before you hand a to-do over.

A session gets a copy of the rules when it starts. If you change a rule later, running sessions keep what they got, and the next session gets the new version. To see what a session got, open its info panel and look at **Rules given to the agent**.

Rules never change permissions. They don't approve or deny requests, don't change the permission mode, and don't relax "no push, no PR". Permission requests still come to you.

## Scope and limits

- **Per node.** Each node keeps its own rules. A rule for all projects can also be kept in step across the nodes of a [space](/docs/spaces/): set **Sync scope** to **Group nodes** when you save it, and use **Align group nodes** on the Rules page to compare the copies.
- **Per project.** **Applies to** is either **All projects** on the node or one project. A session gets the rules for all projects plus the rules for its own project.
- **Size.** A session gets at most 4096 bytes of rules, including a fixed opening line. Chinese and other non-Latin text take more bytes per character. A change that would go over is refused when the rule would take effect, so nothing is ever cut off silently. Merge or disable a few rules first.
- **Stale rules.** An active rule that no session or Twin decision has used for 60 days becomes **Stale**. It is no longer given to agents and doesn't count toward the size limit. **Restore** brings it back.

## Add a rule

1. Open **Twin** at the bottom of the left sidebar and switch to the **Rules** tab. On a node without Twin, the entry is called **Rules**. You can also type "Rules" in the command palette.
2. Choose **Add a rule**. A draft card opens above the tabs.
3. Write the rule in your own words, up to 600 characters. Line breaks are kept.
4. Under **Applies to**, choose **All projects** or a project.
5. Choose **Save**.

You should see the rule under **Active**, and the size meter at the top of the page shows how much of the limit is used. A rule you write yourself takes effect at once: the next session you hand a to-do to gets it.

To change a rule, choose **Edit** at the top right of its card. The form opens inside the card. Switching tabs keeps your drafts on the page. Save each change you want to apply.

There are three other ways to get a rule:

- **Record as a rule.** On a permission request or question card, **Record as a rule** sits next to the answer buttons. It opens the editor with a sentence filled in from the request and your choice. It doesn't answer the request, and you have to change the text into your own words before you can save it.
- **Always do this.** When you answer an agent's question or a Twin question, tick **Always do this**. After the answer goes through, the same editor opens.
- **Extract rules.** In a session's **More** menu, **Extract rules** sends the decisions you made in that session (your answers, interjections and what you said after cancelling, with a little of the agent's text around them) to the judgment backend you configured, which suggests rules. They arrive as rules to review. It needs a judgment backend under **Node settings → Twin** or in `config.toml`. See [Twin](/docs/twin/). Automatic extraction is off unless you turn on **Extract rules automatically**.

## Review rules an agent proposes

An agent in a session Anycon started can propose a rule with `anycon rule add`. Proposed and extracted rules wait with the status **To review** and do nothing until you confirm them.

1. Open **Inbox**. Each proposed rule has its own row under **Later**, labeled **Rule to review**. The **To review** tab on the Rules page lists them too.
2. Open the rule and read all of it. The buttons only appear next to the full text.
3. Choose **Confirm**, **Edit, then confirm**, or **Reject**. A rejected rule is kept, so the same suggestion isn't made again, but it never takes effect.

Read a proposed rule the way you would read a command the agent wants to run. Once confirmed, it goes into the system prompt of every session you hand a to-do to.

## Use the CLI

```bash
anycon rule add "Write the failing test first, then the fix."
anycon rule add "Use pnpm, not npm." --project my-app
anycon rule ls
anycon rule show 3f2a
anycon rule confirm 3f2a
```

A unique prefix of a rule's id is enough. `anycon rule ls` shows the ids.

| Command | What it does |
| --- | --- |
| `anycon rule add <text>` | Add a rule. `--project` limits it to one project |
| `anycon rule ls` | Active rules and rules to review, plus how many bytes a session gets. `--all` adds disabled and rejected ones |
| `anycon rule show <id>` | The full text, status, project and where the rule came from. Read it here before you confirm |
| `anycon rule confirm` / `reject <id>` | Confirm or reject a rule that waits for you |
| `anycon rule disable` / `enable <id>` | Switch a rule off without deleting it, and back on |
| `anycon rule restore <id>` | Bring back a stale rule |
| `anycon rule rm <id>` | Delete a rule |
| `anycon rule extract <session>` | Extract rules to review from a session |

To add rules to the sessions you start yourself as well:

```bash
anycon config set rules.inject_manual_sessions true
```

Inside an agent session that Anycon started, `anycon rule add` only proposes, and `confirm`, `reject`, `disable`, `enable`, `restore`, `rm` and `extract` refuse to run.

## What rules can't do

> Rules are text the agent may ignore, not a defense against prompt injection. The "proposed by an agent" mark is self-reported, so an agent with a shell can still write a rule that is active at once. What really protects you is that you read and confirm proposed rules, and the size limit. See [Privacy and security](/docs/privacy/#agents-and-anycons-guardrails).

## Where to next

- [Inbox and to-dos](/docs/inbox-todos/): hand a to-do to an agent and see the rules it gets.
- [Twin](/docs/twin/): Twin's decisions follow your rules too.
- [Configuration](/docs/configuration/): judgment backends for extracting rules.
- [Several machines and spaces](/docs/spaces/): sync rules across the nodes of a space.

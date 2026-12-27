---
title: Worktrees and changes
description: Give each session its own Git worktree and branch, review its diff against the base, keep it in sync, and clean up when it's done.
---

Two agents editing the same checkout overwrite each other's work. A worktree avoids that: each session gets its own folder and its own branch in the same repository, so several agents can work on one project at once. This page shows how to start a session in a worktree, review what it changed, and clean up afterwards.

> A worktree keeps agents' edits apart. It is not isolation. The agent still runs as your user and can read and write anything outside its worktree that its permission mode allows.

## Before you start

- The project is a Git repository, its folder is the repository root, and the repository has at least one commit. A project created with **Initialize a Git repository** has no commit until you make one.
- Optional: the GitHub CLI `gh`, installed and signed in on the machine, to see the pull request status of a branch.

## Start a session in a worktree

1. Open the project and choose **New session**.
2. Next to the project name above the input, open the button that shows where the session works. On a phone, the workspace selector is also above the input.
3. Under **Work in**, choose **New worktree**.
4. Under **Based on**, choose the branch to start from: one of the **Local branches** or **Remote branches**. The default is the upstream of the current branch, for example `origin/main`, or the current branch if it has no upstream.
5. Leave **Branch** empty to have a name chosen for you, or type one.
6. Describe the task and send it.

The session header first shows **Creating worktree…**. Then the conversation notes "Started in worktree anycon/fix-the-login-redirect (based on origin/main)", and the agent starts working in the new folder.

Here is what Anycon did:

- It created the folder `.anycon/worktrees/<name>` inside the project, with a new branch from the base. It added `/.anycon/` to the repository's `.git/info/exclude`, so the folder never shows up in `git status`.
- It named the branch `anycon/` plus the first words of your message. When there are none it can use, such as a message in Chinese, it picks a random two-word name.
- It copied the ignored files listed in `.worktreeinclude`, if the project has one (see below).

By default, new sessions in a Git project start in a new worktree. Choose **Current folder** to have the agent work in the project folder itself, on whatever branch is checked out there.

### Bring along files Git ignores

A new worktree contains only the files Git tracks. Files like `.env` are missing, and so are installed dependencies such as `node_modules`, so the agent may have to install them first. To copy ignored files into every new worktree, list them in a `.worktreeinclude` file at the project root, using the same patterns as `.gitignore`:

```text
.env
.env.local
config/secrets.json
```

Anycon only copies these files. It runs no scripts.

## Watch the branch

A session in a worktree shows a branch chip above the input: the branch, its base, how many commits it is ahead of and behind the base, and how many files are uncommitted. Click it to open the **Changes** view.

## Review the changes

Switch the session header from **Chat** to **Changes**. On a narrow phone screen, the switch is in the ⋯ menu. The view shows:

- A status line: branch and base, commits ahead and behind, uncommitted files, conflicts, the upstream and any unpushed commits, and the pull request with its checks, such as "PR #12 · Open". Pull request status needs `gh` on the machine.
- **Compare**: **Against base** lists every file the branch changed since it left the base, committed or not. **Uncommitted** lists only what isn't committed yet. Each file shows its status and `+N −M`. Click a file to see its diff.

Files you can still open have a **Download** button. For HTML files, use **Open as web page** if the node supports [folder previews](/docs/preview/#open-html-reports-and-other-files-the-agent-wrote). The view refreshes after every turn. **Refresh** reads it again.

A session working in the project folder itself has a **Changes** view too, but it only shows uncommitted changes.

## Sync with the base

When the base has moved on, **Sync base** merges its new commits into the session's branch. If the base is a remote branch like `origin/main`, Anycon fetches it first. It needs a clean worktree and an idle agent. If you have uncommitted changes, use **Ask agent to commit** first.

If the merge hits conflicts, it stops halfway and lists the files. Choose **Let the agent resolve** to have the agent fix them and finish the merge, or **Abandon merge** to undo it.

## Commit, push and open a pull request

Anycon creates the worktree and branch, merges the base when you choose **Sync base**, and removes the worktree when you clean up. In an ordinary session, ask the agent to commit, push or open a pull request through its usual permissions. A [flow run](/docs/flows/) can also commit checkpoints on its own run branch.

- **Ask agent to commit** sends the agent a message asking it to commit the current changes with a message that sums them up.
- **Create PR** sends a message asking it to push the branch and open a pull request against the base with `gh pr create`.

Both send ordinary messages. If the agent is busy, they follow the session’s [follow-up behavior](/docs/sessions/#send-follow-ups-while-it-works).

To block routine pushes and pull request commands, turn on **No push, no pull requests** under **More** in a Claude Code or [mirrored agent](/docs/mirror/) session. Claude Code applies permission rules to native sessions. For a mirrored session, the project’s node applies the restriction to commands it runs for the agent. This setting blocks specific command patterns and cannot guarantee that the agent will never push.

With Codex's Workspace mode, `git commit` inside a worktree asks for approval. That is expected: the repository's `.git` folder lies outside the worktree.

## Clean up

When you **Archive** a session that has a worktree, Anycon asks what to do with it:

| Choice | What happens |
| --- | --- |
| **Automatic** | Deletes the worktree if it has no uncommitted changes, and keeps it otherwise. The branch is deleted too, but only if it has no commits of its own and no upstream. |
| **Keep the worktree** | Leaves the folder and the branch as they are. |
| **Delete the worktree** | Deletes the folder and discards uncommitted changes. The branch stays. |

**Delete** asks the same question, plus **Also delete branch**. Deleting the branch loses its commits unless they are merged or pushed somewhere else.

**Unarchive** rebuilds a deleted worktree from its branch, so you can pick the session up again.

Worktrees you kept, and worktrees whose session was deleted, are listed under **Node settings → Workspace → Worktrees**. Delete them there once their session is archived. With `gh` signed in on the machine, **Archive when the pull request closes** under **Node settings → Limits** archives a session automatically once its branch's pull request is merged or closed.

## Settings

These are under **Node settings → Limits**, in the **Worktrees** section, and apply to new sessions from every device:

| Setting | Default | Config key |
| --- | --- | --- |
| **Where new sessions start** | **A worktree of its own** | `worktree.default` |
| **Branch prefix** | `anycon` | `worktree.branch_prefix` |
| **Archive when the pull request closes** | Off | `worktree.auto_archive_on_pr_close` |

## From the CLI

| Task | Command |
| --- | --- |
| Start in a new worktree | `anycon new --project my-app --worktree --base origin/main "fix the login redirect"` |
| Start in the project folder | `anycon new --project my-app --here "update the README"` |
| List changed files | `anycon diff last --stat` |
| Print the full diff | `anycon diff last` |
| Sync with the base | `anycon sync last` |
| Abandon a conflicted merge | `anycon sync last --abort` |
| Archive and keep the worktree | `anycon archive last --keep-worktree` |
| Delete with worktree and branch | `anycon delete last --remove-worktree --delete-branch` |
| List or remove leftover worktrees | `anycon worktrees`, `anycon worktrees remove <id>` |

`--branch <name>` sets the branch name. Without `--worktree` or `--here`, `anycon new` follows the node's **Where new sessions start** setting and falls back to the project folder when a worktree isn't possible. See [Use the CLI](/docs/cli/).

## Where to next

- [Sessions and approvals](/docs/sessions/): models, permission modes and answering requests.
- [Dev server preview](/docs/preview/): open the app an agent is running in its worktree.
- [Inbox and to-dos](/docs/inbox-todos/): hand a to-do to an agent, which starts it in its own worktree.

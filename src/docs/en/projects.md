---
title: Projects
description: Create, clone, link, rename and trash projects on a node, and start a temporary session when you don't need a project.
---

A project is a folder on the machine that runs your agents. Every session works inside a project, or in a temporary folder of its own. This page shows how to add projects, keep them tidy, and remove them.

## Before you start

The node has to be online. While it is offline, the project list shows the last copy this browser saw, if it has one, and **New project** is turned off.

## How projects work

When you ran `anycon init`, you chose a workspace folder, for example `~/anycon`. **Every folder directly inside it is a project.** There is nothing to register: create a folder in Finder or a terminal and it appears in the Web UI within a few seconds.

```bash
mkdir ~/anycon/my-app
```

The project list shows each project's name, Git branch, whether it has uncommitted changes, when it was last modified, and how many sessions are running in it.

The node only watches the top level of the workspace folder: a folder that is added, removed or renamed. It doesn't watch the files inside a project. To see what an agent changed, use the session's **Changes** view (see [Worktrees and changes](/docs/worktrees/)) or the project's **Files** button.

Project names are unique on a node. On a case-insensitive disk, the default on macOS and Windows, `my-app` and `My-App` count as the same name.

## Create an empty project

1. On the node's home page, choose **New project**.
2. Pick **Empty project** and type a **Name**, such as `my-app`.
3. Leave **Initialize a Git repository** checked if you want `git init` run in the new folder.
4. Choose **Create**.

You should see `my-app` in the project list. On disk it is `~/anycon/my-app`.

## Clone a Git repository

1. Choose **New project**, then **Clone from Git**.
2. Paste the **Repository URL**. Anycon accepts `https://…`, `ssh://…` and `git@host:path` addresses.
3. Optionally type a **Name**. By default the folder is named after the repository.
4. Choose **Clone**. A progress bar follows the clone, and **Cancel** stops it and removes the half-cloned folder.

The clone runs on your machine with the credentials already there: your SSH keys and SSH agent, or Git's credential helper. Anycon never asks for or stores a Git password. If a private repository fails to clone, run `git clone <url>` in a terminal on that machine and fix the access there first.

## Open an existing folder

You don't have to move code into the workspace folder. You can open a folder that already exists elsewhere on the machine, such as `~/code/my-app`, as a project.

1. Choose **New project**, then **Existing folder**.
2. Browse to the folder, or type its path into **Folder path** and choose **Go**.
3. Choose **Select** on the folder, or **Select this folder** for the folder you are in.
4. Check the **Name** (it defaults to the folder name) and choose **Link folder**.

The project shows a **Linked** badge and its path. Anycon remembers the path only: nothing is moved or copied, and Anycon never moves or deletes your files in a linked folder. Its menu has **Remove from list** instead of **Move to trash**. Removing it doesn't touch the folder, and its sessions stay in your history: link the same folder again and they can continue.

Under **Node settings → Workspace → Folders that can be linked**, check which folders you can link (`workspace.link_roots`). Adding a path here requires the node password. The default, `["~"]`, covers your home folder. Hidden folders can only be linked if they are listed there explicitly, and system or credentials folders such as `~/.ssh` can never be linked. Set it to `[]` to turn linking off. See [Configuration](/docs/configuration/).

If a linked folder is deleted or moved, its project shows **Folder not found** and you can't start new sessions in it. Put the folder back, or remove the project from the list.

## Add more workspace folders

If your code lives in several places, for example on an external disk, you can give the node extra workspace folders. Every folder directly inside them becomes a project too. On the machine:

```bash
anycon config set workspace.extra_roots '["/Volumes/External/projects"]'
anycon service restart
```

Restart the daemon after changing the configured paths. Once it has more than one, **New project** shows a **Location** menu for creating or cloning into a particular folder. The main workspace folder is the default.

If a workspace disk is disconnected or stops responding, the node can still start and serve projects on other disks. Check **Node settings → Workspace** for folders marked **Not available**. Once the disk is back, its projects reappear within a few seconds without a restart.

An extra folder that overlaps another workspace folder, sits inside or contains Anycon's data folder, or is the root of a disk is a configuration error: the daemon refuses to start, and `anycon config set` warns you as soon as you set it.

## Rename a project

Open the project, choose ⋯ next to its name, then **Rename project**. The folder is renamed in place, in the same workspace folder.

Claude Code keeps its conversations by folder path. After you rename a project, existing Claude Code sessions in it can't continue, so start a new session. Codex sessions are not affected, and neither are linked projects, because renaming a linked project only changes its name in Anycon.

## Move a project to the trash and restore it

Open the project, choose ⋯, then **Move to trash**. The folder moves to a `.trash` folder in its workspace folder. Nothing is deleted yet. Before moving a project, stop any running sessions, archive sessions with their own worktrees, and finish or cancel its unfinished flow runs. If the project cannot be moved, the dialog lists what is still using it.

To get it back, open **Node settings → Workspace**. Under **Trash**, choose **Restore** next to the project. It returns under its old name, unless another project has taken that name in the meantime.

**Delete permanently** and **Empty trash** delete for good. Anycon also empties items older than 30 days on its own (`workspace.trash_retention_days`).

## Temporary sessions

Sometimes you just want to try something, like *write me a script that renames these photos*, without a project. Start a temporary session:

- On the node's home page, choose **New temporary session**, or
- on the new session page, pick **Temporary session (no project)** in the project menu.

Normally the session gets its own folder under `.scratch/` in the main workspace. To keep it, choose **Make project** next to the session on the node's home page and give the project a name. Deleting a temporary session also deletes its files.

If the main workspace is unavailable, a **new** temporary session can use a folder beside the node's data directory (`~/.anycon-scratch/` by default). It stays there even after the disk returns. You can't turn that session directly into a project. To keep the work, copy its files into a project before deleting the session. Existing sessions on the disconnected disk need that disk back to continue.

## From the CLI

The same operations are available from the `anycon` command. It talks to the local daemon, or to a node you paired the CLI with (see [Use the CLI](/docs/cli/)).

| Task | Command |
| --- | --- |
| List projects | `anycon projects` |
| Create an empty project | `anycon projects create my-app --git` |
| Clone a repository | `anycon projects clone git@github.com:me/my-app.git` |
| Link an existing folder | `anycon projects link ~/code/my-app` |
| See which folders can be linked | `anycon projects browse` |
| Remove a linked project from the list | `anycon projects unlink my-app` |
| Rename | `anycon projects rename my-app my-web-app` |
| Move to the trash | `anycon projects trash my-app` |
| Turn a temporary session in the main workspace into a project | `anycon promote <session> my-script` |

`create` and `clone` take `--root <path>` to pick a workspace folder other than the main one. Restoring from the trash is only in the Web UI.

## Where to next

- [Sessions and approvals](/docs/sessions/): start an agent in a project and answer what it asks.
- [Worktrees and changes](/docs/worktrees/): run several agents in one repository, each on its own branch.
- [Configuration](/docs/configuration/): `workspace.root`, `workspace.extra_roots`, `workspace.link_roots` and the rest.

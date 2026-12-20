---
title: Configuration
description: Where the daemon keeps its files, how to change its settings with anycon config, which settings apply right away, the environment variables it reads, and its daily update check.
---

The daemon works with its defaults, so you may never need this page. Come here when you want to change a setting, find a file, or turn off the daily update check.

## Where things live

Everything the daemon keeps is in one folder: `~/.anycon/` on macOS and Linux, `%USERPROFILE%\.anycon\` on Windows.

```text
~/.anycon/
├── config.toml          the settings on this page
├── daemon.db            session history, to-dos, rules, and the audit log
├── blobs/               attachments
├── keys/                the node's private key and its token for the hub
├── peers.json           the devices paired with this node
├── logs/                the daemon's log, one file per day
├── update-check.json    the result of the last update check
├── update-install.json  the progress of the last update the daemon installed
├── client/              keys for when this machine's CLI connects to a node
└── daemon.sock          how the anycon command reaches the daemon
```

On Windows there is no `daemon.sock`. The command reaches the daemon over a named pipe instead.

Your projects are not in this folder. They live in the workspace you chose when you ran `anycon init`, `~/anycon` by default.

> Session history exists only in this folder, not on the hub, so back the folder up. Keep it private too: `keys/` holds the node's private key, and `daemon.db` holds your conversations in plain text. [Use the CLI](/docs/cli/) covers `anycon export` for backing up and moving session history.

### Use another folder

Set `ANYCON_HOME` to keep the data somewhere else, for example on a bigger disk. Set it before `anycon init` and `anycon service install`, and keep it set in your shell profile, so that later `anycon` commands find the same daemon:

```bash
export ANYCON_HOME=/Volumes/data/anycon
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service install
```

The service remembers the folder it was installed with.

## Change a setting

Settings are in `config.toml`. Each one has a dotted name: the section, then the key, such as `sessions.max_concurrent`.

```bash
anycon config get sessions.max_concurrent
anycon config set sessions.max_concurrent 4
```

- `get` prints the value in effect, including defaults and anything set by an environment variable.
- `set` checks the whole file before it writes, keeps your comments, and tells you whether the change applied right away. Values are read as TOML: numbers, `true` and `false`, and lists like `'["~/code"]'`. Anything else is stored as text.

To edit the file yourself:

```bash
anycon config edit
```

This opens `config.toml` in your `$EDITOR` and checks it when you close the editor. `anycon config path` prints where the file is.

The daemon notices changes to the file within a second, whichever way you make them. If the file has an error, the daemon keeps its previous settings and logs the error, and it won't start next time until you fix it. `anycon doctor` shows what is wrong.

### From the Web UI

Open the node menu at the top of the sidebar, choose **Manage nodes**, then **Settings** beside your machine. **Node settings → Limits** lists the settings you can change from any paired device, such as how many sessions run at once or when an unanswered approval is denied. They apply right away.

A paired device can turn off dangerous permission modes, dev server preview or Twin. Turning them back on from that device requires the node password. Adding a path under **Node settings → Workspace → Folders that can be linked** also requires it. Only the machine itself can change the workspace roots, hub address and agent commands, or enable [remote checks](/docs/mirror/).

Per-agent settings are under **Node settings → Agents**. See [Agents](/docs/agents/).

### Settings that need a restart

Most settings apply as soon as you save them. The main exceptions, read only when the daemon starts, are:

- `hub.url` and `hub.name`
- `workspace.root` and `workspace.extra_roots`
- `command` and `env` of Claude Code, Codex, and Antigravity CLI, and `agents.env`. Everything under `agents.acp.` applies right away.
- `log.retention_days`

For these, `anycon config set` prints *saved; this key needs a daemon restart to take effect*. Restart the daemon:

```bash
anycon service restart
```

## Settings reference

These are the settings you are most likely to change. Durations are written like `30s`, `20m`, or `2h`.

| Setting | Default | What it does |
| --- | --- | --- |
| `hub.url` | set by `anycon init` | The hub this node connects to. Restart. |
| `hub.name` | the machine's name | How the node appears in the Web UI. Restart. |
| `hub.group` | empty | The [space](/docs/spaces/) this node belongs to. |
| `workspace.root` | `~/anycon` | The main folder for projects. Restart. |
| `workspace.extra_roots` | `[]` | More folders whose subfolders are projects, such as `'["/Volumes/work/projects"]'`. Restart. See [Projects](/docs/projects/). |
| `workspace.link_roots` | `["~"]` | Where you may link existing folders as projects. `[]` turns linking off. |
| `workspace.trash_retention_days` | `30` | Days to keep deleted projects in the trash. `0` disables automatic cleanup. |
| `workspace.scratch_retention_days` | `7` | Days to keep files from ended temporary sessions. `0` disables automatic cleanup. |
| `sessions.max_concurrent` | `6` | How many sessions can run a turn at the same time. The rest wait in a queue. |
| `sessions.idle_timeout` | `20m` | How long an idle agent process stays alive. `0` keeps it running. |
| `sessions.max_attachment_bytes` | `10MiB` | The largest single attachment. |
| `sessions.history_retention` | `forever` | Or a duration such as `90d`, after which old sessions are deleted. |
| `permissions.allow_dangerous_modes` | `true` | Whether modes in which the agent acts without asking can be chosen. |
| `permissions.request_timeout` | `0` | Deny a permission request nobody answers after this long. `0` waits forever. |
| `agents.<id>.enabled` | `true` | Turn an agent off or on. ACP agents: `agents.acp.<id>.enabled`. |
| `agents.<id>.command` | the usual command | Which program to run, for example a full path. Restart, except for ACP agents. |
| `agents.<id>.start_timeout` | `2m` | How long a session waits for the agent's first output. 10 seconds to 1 hour. |
| `worktree.default` | `worktree` | Whether new sessions in a git project start in their own [worktree](/docs/worktrees/) or in the project folder (`local`). |
| `worktree.branch_prefix` | `anycon` | New worktree branches are named `anycon/<name>`. |
| `enroll.approval` | `true` | Let new devices of your account join by QR code or access code. See [Pair browsers and phones](/docs/devices/). |
| `enroll.password` | `true` | Let new devices join with the node password, if one is set. |
| `preview.enabled` | `true` | Allow [dev server previews](/docs/preview/). `false` also closes open ones. |
| `preview.allow_ports` | `[]` | Ports you can preview even when no session opened them, such as `'[3000]'`. |
| `notify.turn_finished` | `when_unwatched` | When to notify you that a turn finished: `always`, `when_unwatched`, or `never`. See [Notifications](/docs/notifications/). |
| `update.check` | `true` | The [daily update check](#the-daily-update-check). |
| `update.auto` | `false` | Install a newer release by itself when the daily check finds one. Only for [installations that can update themselves](/docs/install/#update). |
| `update.remote` | `true` | Let paired devices start an update with **Update now** in the node's settings. |
| `log.level` | `info` | How much the daemon logs: `error`, `warn`, `info`, `debug`, or `trace`. |
| `log.retention_days` | `7` | How many days of logs to keep. Old files are removed when the daemon starts. Restart. |

Settings for rules, judgement backends, and Twin are explained on [Rules](/docs/rules/) and [Twin](/docs/twin/). The `config.toml` that `anycon init` wrote lists more settings with comments, and the [daemon specification](https://github.com/anycon-ai/anycon/blob/main/docs/spec/daemon.md) (in Chinese) describes all of them.

## Environment variables

| Variable | What it does |
| --- | --- |
| `ANYCON_HOME` | The data folder, instead of `~/.anycon`. |
| `ANYCON_UPDATE_CHECK` | `0` turns the update check off, `1` turns it on. Overrides `config.toml`. |
| `ANYCON_LOG` | The log level for this run, such as `debug`. Overrides `log.level`. |
| `ANYCON_<SECTION>__<KEY>` | Overrides any setting, with two underscores between the parts: `ANYCON_SESSIONS__MAX_CONCURRENT=2`. Lists are written as TOML. Keys with a hyphen, such as `agents.claude-code.*`, can't be set this way. |
| `NO_COLOR` | Turns off colors in the CLI's output. |

The daemon reads these from its own environment, for example when you run `anycon daemon` in a terminal or in a container. A service doesn't see what you export in your shell profile, except `ANYCON_HOME`, which `anycon service install` records. For a service, use `anycon config set` instead. Agents are different: they get your login shell's environment, as [Agents](/docs/agents/#the-service-doesnt-use-your-terminals-path) explains. A setting overridden by an environment variable shows as read-only in the Web UI.

## The daily update check

A few minutes after it starts, and then about once a day, the daemon asks `https://anycon.ai/releases.json` whether a newer release exists. If there is one, you see it in `anycon doctor`, under **Updates** in **Node settings → About**, and in the daemon's log. The check only reports the new version. The daemon installs it by itself only if you turn on `update.auto`. [Install the daemon](/docs/install/#update) explains how to update, and which installations can update themselves.

The request carries only a `User-Agent` with the version, OS, and architecture, such as `anycon/0.6.3 (macos; aarch64)`. It carries no account, device, or node identifier and no session content. anycon.ai's server and the network provider in front of it see the request's IP address and time. The project keeps these requests in an access log for at most 30 days, uses them to count active daemons by country, version, and platform, and afterwards keeps only the counts.

Only the daemon makes this request on a schedule. `anycon update` makes the same request when you run it and the daemon is not running. The other `anycon` commands, `anycon mcp`, and the SDK never contact anycon.ai. If the check fails, nothing else is affected.

To turn it off:

```bash
anycon config set update.check false
```

This applies right away. You can also set `ANYCON_UPDATE_CHECK=0` in the daemon's environment. Paired devices can't change `update.check`, `update.auto`, or `update.remote` remotely: they can only be changed on the machine. See [Privacy and security](/docs/privacy/#the-daily-update-check) and the [privacy policy](/privacy/).

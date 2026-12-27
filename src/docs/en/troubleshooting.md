---
title: Troubleshooting
description: Find out what is wrong with anycon doctor and the daemon's logs, then look up the symptom you see and how to fix it.
---

When something doesn't work, the machine that runs your agents usually knows why. Start with `anycon doctor` there, then find the symptom below. The messages in quotes are the ones you see in the Web UI or the terminal.

## Start with anycon doctor

On the machine that runs your agents:

```bash
anycon doctor
```

It runs its checks one by one. Each line starts with `ok` or `FAIL`, then the name of the check and what it found. Under a failed check, a `fix:` line says what to do. At the end you see `all checks passed`, or how many checks failed, in which case the command also exits with a non-zero code. Shortened, the output looks like this:

```text
ok   config             /Users/me/.anycon/config.toml is valid
ok   hub                https://hub.anycon.ai/healthz -> 200, connected
ok   agent:claude-code  Claude Code 2.1.333 ready (12 models) at /Users/me/.local/bin/claude
FAIL sleep              the machine sleeps after 10 min; it cannot receive messages while asleep
     fix: sudo pmset -a sleep 0   (or enable "Wake for network access")

1 check(s) failed
```

| Check | What it looks at |
| --- | --- |
| `config` | `config.toml` exists and is valid. |
| `keys` | The node's key exists and only you can read it. |
| `hub` | The hub answers, and whether the daemon is connected to it. |
| `device_token` | The hub accepts this node. |
| `daemon` | The daemon is running. |
| `workspace` | Each workspace folder exists and is writable. |
| `agent:<id>` | Each agent is installed, new enough, and signed in. |
| `login_shell_path` | The agents are on your login shell's `PATH`. |
| `service` | The service is installed. |
| `sleep` | On macOS, whether the machine goes to sleep. |
| `enroll_password` | Whether a node password is set, and whether it is locked. |
| `clock` | The machine's clock is within a minute of the hub's. |
| `blobs` | Attachments, and whether at least 1 GiB of disk is free. |
| `update` | Whether a newer release exists. This check never fails. |

If you set up a judgement backend for [rules](/docs/rules/) or [Twin](/docs/twin/), a `judge` line checks it and shows `warn` when something is off.

`anycon doctor` also works when the daemon isn't running. It then checks what it can by itself.

## Check the service and the logs

```bash
anycon service status
```

This shows whether the service is installed and running, followed by the last lines of the log.

```bash
anycon logs
anycon logs -f
```

`anycon logs` prints the last 200 lines of the daemon's log, and `-f` keeps printing new ones. The log files are in `~/.anycon/logs/`, one per day (`daemon.log.2026-12-01`), and are kept for 7 days.

- **macOS:** launchd also writes `launchd.err.log` to that folder. Look there if the daemon stops right after it starts.
- **Linux:** the same early output is in the journal: `journalctl --user -u anycon`.
- **Windows:** the logs are in `%USERPROFILE%\.anycon\logs\`.

From a paired device, **Node settings → About → View logs** shows the end of the log, without lines that could contain conversation text.

For more detail while you reproduce a problem, raise the log level, then set it back to `info`:

```bash
anycon config set log.level debug
```

The daemon doesn't log your conversations, but its log can contain paths, project names, and error text from agents. Read it before you share it.

## Installing and starting

### anycon: command not found

Open a new terminal first. The installer changes your `PATH`, and terminals that were already open don't see the change.

The install script puts `anycon` in `~/.local/bin`. If that folder isn't on your `PATH`, the script prints the line to add to your shell profile. For zsh, the default shell on macOS:

```bash
echo 'export PATH="$HOME/.local/bin:$PATH"' >> ~/.zshrc
```

On Windows, the installer adds `%LOCALAPPDATA%\Programs\anycon\bin` to your user `PATH`. Open a new PowerShell window. See [Install the daemon](/docs/install/).

### The daemon isn't running

Commands say *the daemon is not running … start it with `anycon service start` or `anycon daemon`*, or the `daemon` line of `anycon doctor` fails.

1. Run `anycon service status`. If it says the service isn't installed, run `anycon service install`. If it's stopped, run `anycon service start`.
2. If the daemon starts and stops again, read the last lines of the log (see above). Common causes:
   - An error in `config.toml`. The `config` line of `anycon doctor` names it. Fix it with `anycon config edit`.
   - *… is not initialized; run `anycon init` first*: the daemon is looking in a different data folder. Check that `ANYCON_HOME` is the same as when you ran `anycon init`.
   - *another anycon daemon is already running*: you also started `anycon daemon` in a terminal. Stop that one with `Ctrl+C` and let the service run.
   - The data was written by a newer version. See [the next section](#the-daemon-refuses-to-start-after-a-downgrade).

### The daemon refuses to start after a downgrade

The log says:

```text
the data in … was written by a newer version of anycon (database migration … is unknown to this version); use the newer version, or restore the backup taken before the upgrade
```

A new release may upgrade the daemon's database, and older versions can't read the upgraded data. Versions before 0.4 say *migration … was previously applied but is missing in the resolved migrations* instead.

Either install the newer version again, or run `anycon service stop`, put back the copy of `~/.anycon/` you made before the upgrade, and run `anycon service start`. Anything that happened on the node since that backup is lost. [Install the daemon](/docs/install/#update) explains how to update safely.

### The daemon stops when you log out

On Linux, a systemd user service stops when you log out unless lingering is on for your user. Turn it on once:

```bash
loginctl enable-linger $USER
```

On Windows, the service is a scheduled task that starts when you sign in, so someone has to be signed in to the machine for the daemon to run.

## The node is offline

### The Web UI shows the node as offline

If you see **No hub connection** or **Connecting**, check the network on the device running the browser. The browser cannot yet tell whether the node is online. The reconnect banner has a **Retry now** button.

If the hub reports **Node offline**, you may also see *This node is offline. New messages stay on this device until it is back.* Messages you send wait on your device and go out when the node returns.

1. Check that the machine is on, awake, and online.
2. On the machine, run `anycon service status` to see whether the daemon is running.
3. Run `anycon doctor` and look at the `hub` and `device_token` lines:
   - If `hub` fails, the machine can't reach the hub. Check the network and any firewall (the daemon only needs outgoing HTTPS), and the address in `anycon config get hub.url`.
   - If `device_token` fails with *the device may have been revoked*, the node was removed from your account, and the Web UI says *This node was removed from your account*. See [Set the node up again](#set-the-node-up-again).

### Set the node up again

When a node was removed from your account, or you want to start over, give it new keys and pair again. Use the same options as the first time:

```bash
anycon init --force --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini --yes
anycon service restart
anycon pair
```

> `anycon init --force` creates new keys and writes a fresh `config.toml`. Every device paired with this node has to pair again, and settings you changed have to be set again. Projects and session history stay.

### The Mac goes to sleep

A sleeping machine can't answer, so the node goes offline until it wakes. The daemon reconnects by itself afterwards. `anycon doctor` fails the `sleep` check when sleep is on.

For a Mac that should be reachable around the clock, turn off automatic sleep in **System Settings**, or run:

```bash
sudo pmset -a sleep 0
```

Turning on **Wake for network access** also helps. A laptop also sleeps when you close its lid.

## A workspace disk is unavailable

If you see *the disk is not responding* or a message saying a workspace root is unavailable, open **Node settings → Workspace** and check the path. On the machine, reconnect or mount the disk at that path. Run `anycon doctor` to check it. Projects return automatically within a few seconds. Restart only if you changed the configured workspace paths.

You can still work in a project on another disk or start a [temporary session](/docs/projects/#temporary-sessions). A temporary session created in the fallback folder can't be converted directly into a project.

## Agents

### An agent is missing or not installed

1. After installing an agent, check again right away: `anycon agents --refresh`, or **Re-detect** under **Node settings → Agents**.
2. Read the `issue:` and `hint:` lines that `anycon agents` prints for it.
3. If the agent works in your terminal but not in Anycon, the service is using a different `PATH`. See [The service doesn't use your terminal's PATH](/docs/agents/#the-service-doesnt-use-your-terminals-path).
4. If it shows as **Disabled**, turn it on: `anycon config set agents.<id>.enabled true`.

ACP agents such as OpenCode or Goose only appear once their command is installed. Anycon never downloads an agent for you.

### The agent isn't signed in

The agent shows **Not signed in**, or a session ends with *The agent is not signed in, or its credentials were rejected. Check its status in the node settings.*

Sign in on the machine, as the same user the daemon runs as: `claude` for Claude Code, `codex login` for Codex, `agy` for Antigravity CLI. Then run `anycon agents --refresh`.

### Claude Code won't resume after an account change

Sign back in to the original Claude account on the node and retry. Choose **Use this account** only if you want to share the entire conversation, including files Claude has read, with the account now signed in.

### The agent's version is too old

The agent shows **Version too old**. Anycon needs Claude Code 2.1.0 or newer and `codex-cli` 0.157.0 or newer.

```bash
claude update
npm i -g @openai/codex@latest
```

If it still shows the old version, you probably have two copies installed. The `path:` line in `anycon agents` shows which one the daemon uses.

### A session stops with "agent did not respond"

The turn ends with *agent did not respond within 2 minutes*. The agent didn't produce any output within its start timeout. This happens more often in long conversations, where the model takes longer to start answering.

Send the message again. If it keeps happening, raise the agent's start timeout in **Node settings → Agents**, or with `anycon config set agents.<id>.start_timeout 5m`. See [Agents](/docs/agents/#start-timeout). If the agent never answers, try it in a terminal on the machine and check `anycon logs`.

### A permission mode is missing

A node can disallow dangerous modes such as `bypassPermissions` or `full_access`. If you want to allow them again, enable **Node settings → Limits → Allow dangerous permission modes** with the node password, or run this on the machine.

```bash
anycon config set permissions.allow_dangerous_modes true
```

## Pairing and unlocking

### The pairing code expired

*That code does not exist or has expired. Run anycon pair again.* A pairing code is valid for 5 minutes and works once. Starting another pairing on the same node, with `anycon pair` or **Add device**, also replaces the earlier code. Run `anycon pair` and use the new code.

If it says *The code is wrong or has expired*, check for typos too. Dashes and upper or lower case don't matter.

### Too many attempts

*Too many attempts. Wait a minute and try again.* The hub limits how quickly you can try codes. Wait a minute, then run `anycon pair` again.

### The account has reached a limit

*Your account has reached a limit on devices, nodes or daily pairing attempts.* On the public hub, the free plan has two nodes per account, and the number of pairings per day is limited. **Account settings → Quota** shows which limit is full.

- **Devices:** remove the ones you no longer use under **Account settings → Devices**.
- **Nodes:** to replace a machine, remove the old node first, under **Node settings → About → Remove node**. This works while the node is offline.
- **Daily pairings:** the limit counts the last 24 hours, so a slot frees up as each attempt passes 24 hours old.

### The node did not answer

*The node did not answer in time. Check that its daemon is running.* The node has to be online while you pair. Check `anycon service status` and `anycon doctor` on the machine, then run `anycon pair` again.

### The node's key has changed

*This node’s key has changed. Remove it in settings first, then pair again.* The node was set up again, for example with `anycon init --force`, and has new keys. Your browser still holds the old ones and won't replace them silently, because a changed key could also mean someone is impersonating the node.

If you did set the node up again, remove the old entry: open the node and choose **Forget this node**, or use **Remove node** under **Node settings → About**. Then pair again. On another computer's CLI, run `anycon disconnect <node>` before connecting again.

If the node shows *This node no longer recognizes this device*, it was reinstalled or this browser was revoked. Choose **Unlock again** or **Pair again**.

### Password unlock is locked

*Password unlock for this node is locked after 10 wrong attempts in a row.* After 3 wrong attempts in a row, each new try has to wait longer, and after 10 the node stops accepting the password.

1. If the failed attempts were yours, turn password unlock back on, on the machine:

   ```bash
   anycon passwd --enable
   ```

   It first shows the recent failed attempts, with their time and the name the device gave, and asks before it unlocks. From a paired device, use **Node settings → Access** instead.

2. If they weren't yours, set a new password instead. That also lifts the lock. `anycon audit` has the full record of the attempts.

   ```bash
   anycon passwd
   ```

`anycon passwd --status` shows the current state.

## Notifications don't arrive

Check that notifications are turned on for this browser, and on iOS that you opened Anycon from its icon on the home screen. By default you only hear about a finished turn when no device is showing that session. [Notifications](/docs/notifications/) walks through the setup for each platform.

## Report a bug or a security problem

**Bugs and feature requests** go to [GitHub Issues](https://github.com/anycon-ai/anycon/issues). Include the output of `anycon version` and `anycon doctor`, and the log lines around the problem. Issues are public, so remove anything private first: session content, tokens, keys, paths you'd rather not show. **Help & feedback** in the Web UI lists your account ID and the hub and Web UI versions to copy, and, if the hub's operator set one up, an email address for account problems.

**Security problems** should not go into a public issue. Report them privately through GitHub (**Security → Report a vulnerability** in the [Anycon repository](https://github.com/anycon-ai/anycon/security)) or by email to security@anycon.ai. The [security policy](https://github.com/anycon-ai/anycon/blob/main/SECURITY.md) explains what happens next.

---
title: Install the daemon
description: Install anycon on the machine that runs your agents, connect it to a hub, run it as a service, and keep it up to date.
nav: Install
---

The daemon is the part of Anycon that runs on the machine with your agents. This page covers installing it, connecting it to a hub, keeping it running, updating it, and removing it. If you followed [Getting started](/docs), you have done the basics already. Come back here when you need the details.

The daemon and the command-line tool are the same binary, `anycon`. You install it once per machine.

## Supported platforms

| System | Requirements |
| --- | --- |
| macOS | Apple silicon or Intel |
| Linux | x86_64 or arm64, glibc 2.35 or newer (Ubuntu 22.04, Debian 12, and newer) |
| Windows | x64, Windows 10 1809 or Windows Server 2019 or newer. Windows on Arm uses the x64 build. |

On other platforms, such as Linux with musl or an older glibc, [build from source](#from-source).

## Install

### Install script (macOS, Linux, recommended)

```bash
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
```

The script checks the download's SHA-256 checksum and puts `anycon` in `~/.local/bin`, without `sudo`. If that folder is not on your `PATH`, the script says so and prints the line to add to your shell profile.

This is the only installation that can [update itself](#update): the script leaves a small `.anycon-install` marker file next to the binary, and the daemon only replaces binaries that carry it.

To install a specific version or into another folder, set these on the `sh` side of the pipe:

```bash
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | ANYCON_VERSION=0.4.6 ANYCON_INSTALL_DIR=/opt/anycon/bin sh
```

### Homebrew (macOS, Linux)

```bash
brew install anycon-ai/tap/anycon
```

Homebrew manages this installation, so you upgrade it with `brew upgrade anycon`. The daemon can't update itself.

### Windows (PowerShell)

```powershell
irm https://github.com/anycon-ai/anycon/releases/latest/download/install.ps1 | iex
```

It checks the checksum, installs to `%LOCALAPPDATA%\Programs\anycon\bin`, and adds that folder to your user `PATH`. No administrator rights are needed. Open a new terminal afterwards so the new `PATH` takes effect. To pin a version, run `$env:ANYCON_VERSION = '0.4.6'` first. On Windows the daemon can't update itself: to upgrade, run the same command again.

### From source

You need a current stable Rust toolchain. In a clone of the [Anycon repository](https://github.com/anycon-ai/anycon):

```bash
cargo install --path crates/cli --locked
```

On Windows, also install the small launcher the service uses to run without a console window:

```powershell
cargo install --path crates/windows-launcher --locked
```

A build from source can't update itself. To upgrade, update the clone and run the same commands again.

### Check the install

```bash
anycon version
```

Each [GitHub release](https://github.com/anycon-ai/anycon/releases) also has the archives for every platform, a `SHA256SUMS` file, and build provenance you can check with `gh attestation verify <file> --repo anycon-ai/anycon`.

## Connect to a hub

`anycon init` writes the daemon's configuration and creates its keys:

```bash
anycon init --hub https://hub.anycon.ai --workspace ~/anycon --name mac-mini
```

| Option | What it does |
| --- | --- |
| `--hub` | The hub this node connects to: `https://hub.anycon.ai` for the public hub, or your own hub's address. |
| `--workspace` | The folder that holds your projects. Default `~/anycon`. Every folder inside it shows up as a project. |
| `--name` | How the node appears in the Web UI. Default: the machine's hostname. |
| `--yes`, `-y` | Don't ask questions. Use the defaults for anything you didn't pass. |
| `--force` | Initialize again on a machine that was already set up. |

Without `--yes`, `init` asks for anything you left out. Use `--yes` when you paste several commands at once, so the next line isn't read as an answer.

Configuration, keys, and session history go into `~/.anycon/` (`%USERPROFILE%\.anycon\` on Windows). Set `ANYCON_HOME` to use another folder. See [Configuration](/docs/configuration).

> `anycon init --force` creates new keys and resets `config.toml` to the defaults. Every device paired with this node stops working and has to be paired again. Use it when you move the node to another hub, following [Move from the public hub](/docs/self-host#move-from-the-public-hub), not to fix a small mistake. To change a single setting, use `anycon config set` instead.

To keep projects in more than one place, for example on an external disk, see [Projects](/docs/projects).

## Run the daemon

### As a service (recommended)

```bash
anycon service install
```

This registers the daemon as a service for your user and starts it. From then on it starts whenever you log in.

| System | Service |
| --- | --- |
| macOS | a launchd agent |
| Linux | a systemd user service |
| Windows | a scheduled task named `anycon`, started at logon without a console window |

None of these need administrator rights. Manage the service with:

```bash
anycon service status
anycon service restart
anycon service stop
anycon service start
anycon service uninstall
```

`anycon service status` shows whether the daemon is running and its latest log lines. `anycon logs` prints more of the log, and `anycon logs -f` follows it. The log files are in `~/.anycon/logs/`, one per day, kept for seven days.

On Linux, a systemd user service stops when you log out unless lingering is on for your user. On a server you reach over SSH, turn it on once:

```bash
loginctl enable-linger $USER
```

### In the foreground

```bash
anycon daemon
```

The daemon runs in your terminal and logs there, until you press `Ctrl+C` or close the terminal. This is handy for a quick try or for watching the logs.

### Keep the machine awake

The daemon reconnects by itself after the machine wakes from sleep, but it can't answer while the machine is asleep. If you want a Mac to be reachable around the clock, turn off automatic sleep in **System Settings**. `anycon doctor` warns you when sleep is on.

## Check that it works

```bash
anycon doctor
```

`anycon doctor` runs its checks one by one and prints a fix for anything that fails: the configuration and keys, whether the hub is reachable, whether the daemon is running, the workspace folders, each agent and whether it is signed in, the service, the sleep setting, and whether a newer release exists. It exits with a non-zero code if a check fails. In the Web UI, the node's settings show its version and whether an update is available, in the **About** tab.

Next, pair a device: run `anycon pair` and enter the code in a browser. See [Pair browsers and phones](/docs/devices).

## Update

Once a day the daemon checks whether a newer release exists. When there is one, `anycon doctor`, the node's settings in the Web UI, and the daemon log tell you. See [Privacy and security](/docs/privacy#the-daily-update-check) for what the check sends and how to turn it off.

How you update depends on how you installed `anycon`.

### Installed with the install script (macOS, Linux)

The daemon can install the update itself. Start it in any of these ways:

- On the machine, run:

  ```bash
  anycon update
  ```

  It checks for the latest release, asks you to confirm, and installs it. `anycon update --check` only shows what is available. `-y` skips the question.
- In the Web UI, open the node's settings, go to the **About** tab, and choose **Update now**. A paired device can do this for the release the daily check found, unless you turn it off on the machine with `anycon config set update.remote false`.
- Turn on automatic installation on the machine. It is off by default:

  ```bash
  anycon config set update.auto true
  ```

  The daemon then installs each new release that its daily check finds. This needs the update check to be on.

The daemon downloads the release from GitHub and checks its build provenance offline before it installs anything. It waits until no session is running or waiting for you and no agent background task is left before it restarts. `anycon update --now` restarts without waiting. If the new version doesn't start and become healthy, the daemon puts the old binary back, restores its database from a snapshot taken before the upgrade, and starts the old version again. Anything written to the database during that failed start is lost. A version that was rolled back this way can only be retried with `anycon update` on the machine. `anycon doctor` and the node's settings show the progress and the reason for any rollback.

If you installed `anycon` as a plain binary some other way, for example by unpacking a release archive into a folder you can write to, it has no marker yet. The next time a newer release is available, run `anycon update` on the machine and confirm. Once that update has started successfully, the daemon writes the marker and can update itself from then on.

Self-update is not available when the daemon runs as root, or when the folder holding `anycon` is read-only. Run the daemon as the user who owns the installation, or upgrade by hand.

### Installed with Homebrew, on Windows, or from source

1. Back up `~/.anycon/`. A new version may upgrade the daemon's database, and an older version refuses to start on the upgraded data. Going back means restoring this backup.
2. Install the new version the same way you installed it: `brew upgrade anycon`, run the Windows install command again, or rebuild from source.
3. Restart the service so the new binary takes over:

   ```bash
   anycon service restart
   ```

To move a Homebrew installation to the install script, so that it can update itself:

```bash
brew uninstall anycon
curl -fsSL https://github.com/anycon-ai/anycon/releases/latest/download/install.sh | sh
export PATH="$HOME/.local/bin:$PATH"    # if ~/.local/bin is not on PATH yet
anycon service install    # point the service at the new binary
```

Your configuration, keys, and session history in `~/.anycon/` stay where they are.

If you run your own hub, upgrade the hub first, then the nodes. See [Backups and upgrades](/docs/hub-operations).

## Uninstall

1. Stop and remove the service:

   ```bash
   anycon service uninstall
   ```

2. Remove the binary: delete `anycon` and the `.anycon-install` marker next to it from `~/.local/bin`, or run `brew uninstall anycon` if you installed with Homebrew. On Windows, delete the `%LOCALAPPDATA%\Programs\anycon` folder.
3. If you also want to delete the node's data, delete `~/.anycon/`. This deletes the session history for good, because it is stored only on this machine.
4. Remove the node from your account: in the Web UI, open the node's settings and choose **Remove node**. The hub stops routing to it and drops all of its pairings.

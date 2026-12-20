---
title: Pair browsers and phones
description: Add a browser or phone to a node with a pairing code, a QR code, or approval from a device you already paired, and remove devices you no longer use.
nav: Devices
---

Every browser or phone that talks to a node has to be paired with it once. Pairing gives that device its own key and its own encrypted channel to the node. This page covers every way to add a device, how to approve one from a device you already have, and what to do when a device is lost.

Pairing is per device and per node. Your phone needs its own pairing even if your laptop is already paired, and a second node has to be paired on every device that should reach it.

## Before you start

- **The node is online**: the daemon is running and connected to the hub. `anycon doctor` on the machine checks this.
- **The new device is signed in** to the same hub account as the node. Open the hub's address (for example [hub.anycon.ai](https://hub.anycon.ai)) and sign in.

Pick a method by what you have at hand:

| You have | Use |
| --- | --- |
| A terminal on the node | [A pairing code](#pair-with-a-pairing-code), or [a QR code](#pair-a-phone-with-a-qr-code) for a phone |
| A paired phone or browser nearby | [The unlock page](#add-a-device-without-a-pairing-code): scan, or approve with a 6-digit code |
| Only your account | [The node password](#node-password), if you set one |

## Pair with a pairing code

### 1. Print a code on the node

```bash
anycon pair
```

It prints a 16-character pairing code such as `7K3P-Q2MX-4FWD-H8RT` and a pairing link, then waits up to five minutes. The code is generated on your machine and never sent to the hub. Add `--name iphone` to give the new device a name as soon as it is paired.

### 2. Enter it on the new device

Where you type the code depends on the browser:

- **No node in this browser yet**: the setup page, or the **Get started** page, has a **Pairing code** field.
- **The account already has a node, but this browser isn't paired**: Anycon opens the unlock page. Choose **Use a short pairing code instead**.
- **This browser already has other nodes**: open the node menu at the top of the sidebar and choose **Pair another node**.

Type or paste the code into **Pairing code** and press **Pair**. Dashes and case don't matter, and you can paste the whole pairing link. Before you press **Pair**, **Change name** sets how this browser appears in device lists.

You should see the connection diagram light up, and then the node opens. In the terminal, `anycon pair` prints the new device's name and exits. If the page says the code is wrong or has expired, run `anycon pair` again for a new one. For other errors, see [Troubleshooting](/docs/troubleshooting/).

### 16 or 8 characters

`anycon pair --short` prints an 8-character code such as `7K3P-Q2MX`, which is easier to type. It is also much easier to guess. During pairing the hub sees enough to test guesses offline, so a hub run by someone else could brute-force an 8-character code. The default 16-character code holds up even against that. Use `--short` only with a hub you run yourself; the CLI warns you when the hub isn't on your own machine or private network.

> On the public hub at hub.anycon.ai, always use the default 16-character code.

In the Web UI, the same choice is the **Long code (16 characters)** switch in the **Add device** dialog, described below.

## Pair a phone with a QR code

On the node, run:

```bash
anycon pair --qr
```

Point the phone's camera at the QR code in the terminal. The phone opens the pairing link. If you aren't signed in yet, sign in first; the code is kept through sign-in. The page then asks you to confirm. Press **Pair this browser** only if you started this pairing yourself, on your own machine: a pairing link adds that node to your account, and anyone could send you a link to theirs.

The code sits in the part of the link after `#`, which browsers don't send to the hub.

If you are at a paired browser rather than at the node's terminal, open **Node settings → Devices → Add device**. It shows a code and a QR code on screen. Each new code replaces the previous one.

**Add the phone to the home screen** if you want an app icon and push notifications. On iPhone and iPad this is the only way to get push. Do it before you pair, then sign in and pair from the home-screen app, because it may keep its own storage apart from the browser. See [Notifications](/docs/notifications/#add-anycon-to-your-home-screen).

## Add a device without a pairing code

When you sign in on a new device and your account already has a node, Anycon opens a page titled **Unlock mac-mini** (or **Unlock a node** if you have several). The node has to be online. Pick one of four ways:

| Option | When to use it | What you do |
| --- | --- | --- |
| **Scan with a paired device** | A paired phone with a camera is at hand | Press **Show QR code**. On the phone, open the account menu, choose **Scan to approve a new device**, scan, and press **Approve**. |
| **Approve on a paired device** | A paired device is at hand, but scanning is awkward | Press **Send request**. On the paired device, [approve it](#approve-a-new-device-from-one-you-already-have). Type the 6-digit code it shows. |
| **I have an access code** | You can reach the node's terminal, or a paired device | Get a code (below) and type it. |
| **Node password** | No paired device is at hand | Type the node password. |

When it works, the new device continues to the node by itself.

### Access codes

On the node:

```bash
anycon pair --enroll
```

Or on a paired device: **Node settings → Devices → Add device → Access code**. The code has 6 digits, works for 5 minutes and 3 tries in total, and only for a device signed in to your account. Six digits are enough here because a code can't be tested offline: every wrong guess uses up a try. A new code replaces the old one.

### Node password

A node password lets you unlock the node from a borrowed laptop or a new phone when none of your paired devices is with you. Set it on the node:

```bash
anycon passwd
```

Type it twice; it isn't shown, and it must be at least 8 characters. You can also set it from a paired device under **Node settings → Access → Set password**. The node checks the password itself and keeps only a value derived from it. Anyone who is signed in to your account and knows the password can add a device, so pick one you don't use elsewhere.

The node limits guessing. After 3 wrong attempts in a row it makes you wait before the next one, and the wait doubles with each further miss. Your paired devices get a security alert. After 10 wrong attempts in a row, password unlock is locked. To turn it back on, run this on the node, which first shows the recent failures and asks you to confirm:

```bash
anycon passwd --enable
```

Or press **Turn it back on** under **Node settings → Access**. If the failures weren't yours, change the password first.

`anycon passwd --status` shows the state, `--disable` turns password unlock off and keeps the password, and `--clear` removes it. On a borrowed computer, don't let the browser save the password.

### Turn methods off

**Node settings → Access** has two switches. **Allow unlocking with the password** turns the node password on and off. **Allow approving from a paired device** controls scanning and access codes. Pairing codes from `anycon pair` always work.

## Approve a new device from one you already have

When a new device chooses **Approve on a paired device**, every paired device shows a blue banner, *A device wants to join mac-mini*, and a push notification if you [turned them on](/docs/notifications/). Press **Review**. The dialog shows the name the new device reports (marked as not verified) and how much time is left.

1. Check that you just started this yourself, on the device in front of you. If not, press **Deny**.
2. Press **Approve**. A 6-digit code appears with a countdown.
3. Type that code on the new device. Don't tell it to anyone: Anycon never asks you for it.

For a scan request, open the account menu and choose **Scan to approve a new device**, or use **Scan to approve** under **Node settings → Devices**. The option only appears on devices with a camera. The camera image is decoded on your device and not uploaded. After the scan, a confirmation shows the node and the device's reported name. Press **Approve**.

> Only approve the device right in front of you. A request you didn't start can mean someone with access to your account is trying to reach your node: deny it.

## Local direct connection

When the browser and the node are on the **same machine**, you can send session traffic directly over an encrypted loopback connection. This is off by default.

1. In that machine's paired browser, open **Node settings → Devices** and select **Local direct connection**.
2. Allow local network access if your browser asks. Look for **Using a local direct connection**. If the connection drops, the browser switches back to the hub and retries in the background.
3. To switch it off, use the same control and choose **Turn off in this browser only** or **Turn off on the node**.

Sign-in, the device list and the Web UI code still come from the hub. Using the Web UI still means [trusting the hub operator](/docs/privacy/). To revoke a device, revoke it on the node too. A device revoked only on the hub can keep an existing direct connection.

## See, rename, and remove devices

In the Web UI:

- **Account settings → Devices** lists every device on your account, grouped by node, with **Rename** and **Revoke**.
- **Node settings → Devices** lists the devices paired with that node, with **Revoke**.

On the node, `anycon devices` lists paired devices with a short ID, and `anycon rename-device` and `anycon revoke` take that ID, a unique start of it, or the exact name:

```bash
anycon devices
anycon rename-device 3f9a2c1e iphone
anycon revoke 3f9a2c1e
```

A revoked device loses access at once and has to pair again. If a node is offline when you revoke a device from the Web UI, the hub stops routing to the device right away, and the node keeps its key until you revoke it again in that node's device list.

To retire a whole machine, use **Node settings → About → Remove node**. It works while the node is offline. Projects and session history on that machine are not deleted; to use it again, run `anycon init --force` on it and pair again.

On a shared or borrowed computer, leave with **Sign out and remove this device** from the account menu. Plain **Sign out** keeps this browser's device key and cached sessions.

## If you lose a device

1. On another paired device, open **Account settings → Devices** and **Revoke** the lost one. Or run `anycon devices` and `anycon revoke` on the node.
2. Open **Account settings → Browser sessions** and sign out the lost browser there too.
3. If a node was offline, revoke the device again from its **Node settings → Devices** when it is back.
4. If the lost device might have the node password saved, change it with `anycon passwd`.

## Security alerts

Your paired devices show a short alert when something changes how devices reach a node: a new device joined through the unlock page, the node password was entered wrongly 3 times in a row, password unlock was locked, the password was changed or removed, or the access settings changed. Click the alert to open **Node settings → Access**, which also lists **Recent access activity**. The same alerts arrive as push notifications and emails under *Security alerts for a node*; see [Notifications](/docs/notifications/).

## Related

- [Use the CLI](/docs/cli/): pair the `anycon` CLI on another computer with `anycon connect`.
- [Several machines and spaces](/docs/spaces/): pair more than one node.
- [Privacy and security](/docs/privacy/): what the hub can see during pairing, and what stays in your browser.
- [Mirroring](/docs/mirror/) lets a project use an agent from another node.

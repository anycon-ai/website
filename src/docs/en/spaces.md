---
title: Several machines and spaces
description: Connect more than one machine, see them together in the Web UI, group them into spaces such as home and work, and move to-dos between them.
nav: Machines and spaces
---

You can connect more than one node: a Mac mini at home, a workstation at the office, a server in the cloud. The Web UI shows them together, with one Inbox, one to-do list, and one session tree. When the list grows, group the nodes into spaces so that home and work don't mix.

## Before you start

- **Each machine needs the daemon**, installed and connected to the same hub as the others. See [Install the daemon](/docs/install/).
- **Check your hub's limits.** The public hub's free plan has one node per account. To connect several machines, [run your own hub](/docs/self-host/): in its default single-user mode there is no limit on nodes. Nodes on different hubs can't share one Web UI.

## Add another node

### 1. Set up the second machine

On the new machine, install `anycon`, then connect it to the same hub under its own name:

```bash
anycon init --hub https://hub.example.com --workspace ~/anycon --name work-pc --yes
anycon service install
anycon pair
```

Plain `anycon init` asks for these values instead: enter your hub's address at the hub step and the new name at the name step, and it offers to start the daemon and print the pairing code.

Give each node a name you can tell apart on a small screen.

### 2. Pair it from a browser you already use

Open the node menu at the top of the sidebar and choose **Pair another node**. Type the pairing code the new machine printed into **Pairing code** and press **Pair**.

You should see `work-pc` open, and it now appears in the node menu.

### 3. Unlock it on your other devices

Pairing is per device, so your phone doesn't know `work-pc` yet. On your phone, open the node menu and choose **Manage nodes**. Tap `work-pc` under **Not unlocked in this browser** to unlock it. The browser you just paired counts as a paired device for `work-pc`, so **Approve on a paired device** works: see [Pair browsers and phones](/docs/devices/#add-a-device-without-a-pairing-code).

The CLI on another computer connects to each node separately; see [Use the CLI](/docs/cli/).

## How several nodes show up

- **The node filter** at the top of the sidebar decides which nodes you see. Tick one or more; the button reads **All nodes**, a node's name, or for example *2 of 3 nodes*. Your choice is remembered in this browser.
- **Manage nodes** shows the full list regardless of the filter. Select a node to open its home page or **Settings** to configure it.
- **Inbox, To-dos, the session tree, Recent, and conversation search** only include the selected nodes, and so does the count on the app icon. When something waits on a node you haven't ticked, a dot on the filter button tells you.
- **Rows show the node** when more than one is selected, so you can tell `my-app` on `mac-mini` from `my-app` on `work-pc`.
- **New projects and sessions** go to the node you are looking at. The **New project** dialog lets you pick another node.
- **Notifications** name the node they come from, for example *On mac-mini*.
- **Offline nodes** show their cached data; see [Getting around the Web UI](/docs/web-ui/#offline-and-cached-data).

Each node keeps its own projects, sessions, to-dos, rules, and settings. Nodes don't talk to each other, except through a [Twin](/docs/twin/) connection you set up yourself.

## Group nodes into spaces

A space is the set of nodes that share a group name. For example, `mac-mini` and `nas` in *Home*, `work-pc` and `build-server` in *Work*.

### 1. Give each node a group

In the Web UI, open **Node settings → Limits**, type a name such as `Home` into **Group**, and save. Or run this on the machine:

```bash
anycon config set hub.group Home
```

It takes effect at once, without a restart. A group name is up to 40 characters on one line. Names are case-sensitive, so `Home` and `home` are two spaces. Leave it empty for no group.

### 2. Switch spaces

As soon as one node has a group, the node filter becomes a space switcher. Its menu lists **All**, then each space with its number of nodes, then the individual nodes as before. Pick a space, and the Inbox, To-dos, session tree, and search show only its nodes. The button shows the space's name.

Choosing a space follows the group: a node you later add to *Work* shows up in it without picking again. Ticking individual nodes still works and keeps exactly the nodes you ticked.

On a phone, **Inbox**, **To-dos**, and **Twin** show the current space next to the menu button. Tap it to switch without opening the drawer.

### 3. Manage spaces

Open the switcher and choose **Manage spaces…**. Here you can set every node's group in one place, or **Rename** a space. A rename is applied to each node that is online; nodes that are offline are listed as not changed, so rename again when they are back. Renaming a space to the name of another one merges the two, after you confirm with **Merge**.

### What a space changes

- **Counts follow the space.** When something waits in another space, the dot on the switcher says where, for example *3 waiting in other spaces (Work: 2, Home: 1)*.
- **Notifications name the space**: *On work-pc · Work*.
- **Anycon never switches for you.** If you open something from a notification or a link that belongs to another space, it shows with a note, *This belongs to the space “Work”, which is not selected*, and a **Switch to this space** button.
- **Everyone sees the same spaces.** The group is stored on the node, so your other devices pick it up the next time they refresh that node's details.

A space is a label for the Web UI, not a permission. Every device still reaches every node it is paired with. To keep a device away from a node, don't pair it, or revoke it ([Devices](/docs/devices/)).

## Move work between nodes

- **To-dos**: open a to-do and choose **Move to another node…**, also in the to-do's row menu. The title, notes, due time, and state are copied to the other node, then the original is deleted. The project is not carried over, because a project name on another node is not necessarily the same project. Both nodes have to be online. Moving to another space asks you to confirm. If something fails halfway, you may end up with two copies, never none. A to-do an agent added has to be accepted before it can move. See [Inbox and to-dos](/docs/inbox-todos/).
- **Rules**: a rule can be kept in sync across the nodes of a space. See [Rules](/docs/rules/).
- **Session history**: sessions can't move between nodes while you work. To copy history to another machine, run `anycon export` on the old one and `anycon import` on the new one; see [Use the CLI](/docs/cli/).
- **Handing work over**: one node's Twin can add to-dos to another node and dispatch them there. See [Twin](/docs/twin/).

## Related

- [Pair browsers and phones](/docs/devices/)
- [Getting around the Web UI](/docs/web-ui/)
- [Run your own hub](/docs/self-host/)

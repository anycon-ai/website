---
title: Getting around the Web UI
description: How the Web UI is laid out on desktop, tablet, and phone, where things are, what the banners mean, and how to search, browse files, use shortcuts, and change the language and theme.
nav: Web UI
---

The Web UI is the page your hub serves at its address, for example [hub.anycon.ai](https://hub.anycon.ai). It works in any modern browser, on a laptop or a phone. This page is a tour: where things are and what the signals mean. The pages linked from each section go into detail.

If you haven't paired a browser yet, start with [Getting started](/docs/).

## Layouts

The layout follows the width of the window:

| Width | Layout |
| --- | --- |
| Desktop, 1200 px and wider | The sidebar on the left, the page in the middle, and in a session the **Session info** panel on the right. |
| Tablet, 768 to 1199 px | The sidebar and the page. **Session info** slides in from the right when you press the ⓘ button. |
| Phone, narrower than 768 px | One column. The sidebar opens as a drawer from the **Menu** button at the top left. Pages you open from another page get a back button, and swiping back works. |

On a wide screen you can unpin the sidebar with the pin button next to the logo, or `⌘B` (`Ctrl+B` on Windows and Linux). It shrinks to a narrow strip and slides out when you hover over it. Drag its right edge to make it wider; double-click the edge to reset.

## Find your way around

The sidebar, from top to bottom:

- **The node filter.** Choose which nodes' items you see. Its menu also has **Manage nodes** and **Pair another node**. With grouped nodes it becomes a space switcher; see [Several machines and spaces](/docs/spaces/).
- The search button and the **New project** button.
- **Inbox**, with the number of things waiting for you: approvals, plans, questions, device requests, and sessions that failed, across your nodes. Anycon opens here. See [Inbox and to-dos](/docs/inbox-todos/).
- **To-dos**, with the number of open items and a **+** to add one.
- **Recent**: the sessions running right now.
- **Your projects** and their sessions. The **+** on a project row starts a new session in it. Sessions started from a to-do fold into one row per project. **Temporary sessions** are listed below the projects. See [Projects](/docs/projects/) and [Sessions and approvals](/docs/sessions/).
- **Twin**, at the bottom, when one of your nodes supports it. It leads to the [Twin](/docs/twin/), [Rules](/docs/rules/), and [Flows](/docs/flows/) pages.
- **The account menu** sits next to **Twin** at the bottom on phones. It contains **Account settings**, **Notification settings**, **Scan to approve a new device**, **Help & feedback**, **Sign out**, and **Sign out and remove this device**.

Open **Manage nodes** to see all your nodes, even those outside the filter. Select a node's name for its projects, temporary sessions, and recent sessions. Select **Settings** on the same row to open **Node settings**. On desktop, choose a section in the left column. On a phone, tap a section in the list and use the back button to return. See [Configuration](/docs/configuration/).

On phones, **Inbox** and **To-dos** scroll along with your projects and sessions. Projects you collapse stay collapsed after you reopen the sidebar or reload the page.

Two markers show up on session rows. A flag means you asked to be told when the session is done ([Notifications](/docs/notifications/#get-notified-when-one-session-is-done)). A bold title with a red dot means it has output you haven't read.

## Status banners

When something needs attention, a banner appears under the top bar. Only the most important one shows at a time:

| Banner | What it means | What to do |
| --- | --- | --- |
| *This browser is disconnected from the hub. Reconnecting… New messages stay on this device.* | This browser can’t send messages through the hub. The node may still be online. | Check your network. Wait for the browser to reconnect or press **Retry now**. |
| *This browser is connected in another tab.* | Only one tab per browser can hold the connection. | Press **Use this tab**, or close the other tab. |
| *This browser was removed from your devices.* | It was revoked. | Press **Pair again**. See [Pair browsers and phones](/docs/devices/). |
| *The hub does not support this version of the web app.* | The hub was upgraded. | Press **Reload**. |
| *This node is offline.* | The machine is asleep, offline, or the daemon stopped. | Check the machine; run `anycon doctor` there. |
| *A device wants to join mac-mini.* | A new device asks for your approval. | Press **Review**. See [Devices](/docs/devices/#approve-a-new-device-from-one-you-already-have). |
| *This browser could not save data locally.* | Browser storage is full or blocked. | Press **Manage storage**. |
| *2 messages not sent yet* | Messages are waiting for their node. | Press **Resend now**, or wait for the node. |
| *Notifications are not enabled in this browser.* | Push is off here. | Press **Turn on**. See [Notifications](/docs/notifications/). |
| *A new version of the web app is ready.* | An update has downloaded. | Press **Refresh** when you're not in the middle of something. |

## Offline and cached data

After your first visit, the Web UI opens even without a network. This browser keeps your device key, the nodes it is paired with, the session list, your drafts and unsent messages, the to-do list, and the history of the 20 sessions you opened most recently, up to 2,000 events each.

When a node is offline, its pages show this cached data, greyed out. If your browser loses its connection to the hub, the page can show **No hub connection** or **Connecting**. **Node offline** means the hub has reported that the node is offline. You can still write: messages are kept on this device as unsent and go out when the node is back. You can't start a new session until then. Files are never cached; the file browser reads them from the node each time.

**Account settings → Storage** shows how much space this site uses. **Clear the cache** removes the cached history and attachments and keeps your keys, drafts, and unsent messages. **Ask the browser to keep it**, under **Keep data when space runs low**, asks the browser not to delete this site's data when the device runs out of space. If the browser does delete it, the device key goes with it and you have to pair this browser again.

The cache sits in the browser's storage without extra encryption. On a shared computer, leave with **Sign out and remove this device**. [Privacy and security](/docs/privacy/) has the details.

## Search and the command palette

Press `⌘K` (`Ctrl+K`), or the search button in the sidebar, to open the command palette.

- **Before you type**, it lists actions such as **New session**, **New project**, **Clone a repository**, and **Open an existing folder**, plus the current node's projects, your nodes, and your sessions by title.
- **Type two or more characters** to also search conversations. Anycon searches your messages and the agents' replies, not thinking or tool output, archived sessions included, on the selected nodes that are online. Matches appear under **In conversations**. Pick one to jump to that message. Nodes that are offline or not unlocked in this browser are listed as not searched.
- **The first row** is always **Add to to-dos**. `⌘Enter` adds what you typed as a to-do.

The search runs on your nodes. The query and the results travel through the same encrypted channel as everything else; the hub only sees metadata. From a terminal, `anycon search` does the same; see [Use the CLI](/docs/cli/).

## Browse files

The file browser shows what is in a project, read-only. Open it with **Files** on a project page, or click the working directory in **Session info**.

- The folder tree is on the left and the preview on the right. On a phone they are two screens.
- Code is highlighted. Markdown shows **Rendered**, with a switch to **Source**. Images are shown.
- **Show hidden files** (the eye button) reveals dot files. A session's worktree lives under `.anycon/worktrees` in the project.
- **Refresh** reads the folder again. The page doesn't update by itself while an agent works.
- In a file's preview, **Copy path** and **Download file** do what they say. An HTML file can also have **Open as web page**, which opens it through a [preview](/docs/preview/).

Text previews show the first 1 MiB of a file, images up to 10 MiB, and downloads go up to 50 MiB. You can't edit, create, delete, or upload files here: ask the agent. A session's diff is in its **Changes** view; see [Worktrees and changes](/docs/worktrees/).

## Keyboard shortcuts

These work on a desktop keyboard. `⌘` is `Ctrl` on Windows and Linux. Single-letter keys do nothing while you are typing in a text box or while a dialog or menu is open.

| Keys | What they do |
| --- | --- |
| `⌘K` | Open the command palette |
| `G` then `I` | Go to **Inbox** |
| `G` then `T` | Go to **To-dos** |
| `G` then `S` | Back to the session or node page you last had open |
| `G` then `A` | Go to **Twin**, if a node supports it |
| `C` | Add a to-do without leaving the page |
| `J` / `K` | Next / previous item in **Inbox** and **To-dos** |
| `[` / `]` | Previous / next session on the same node |
| `⌘⇧A` / `⌘⇧D` | Allow / deny the latest pending request, once |
| `Esc` | While the agent runs, move to **Stop**; press again to stop. Otherwise close the dialog. |
| `⌘B` | Pin or unpin the sidebar |
| `⌘.` | Show or hide **Session info** |
| `Enter` / `Shift+Enter` | Send / new line. **Account settings → Appearance → Enter key** swaps them. |

`⌘⇧A` and `⌘⇧D` only answer requests to use a tool, such as running a command or editing a file, and only with the one-time choice, never "always allow". If the request is off screen, the first press scrolls it into view instead.

## Language and theme

In **Account settings**, look under **This browser** and choose **Appearance**.

- **Theme** lets you select **System**, **Light**, or **Dark**. **System** follows your device.
- **Palette** offers **Classic**, **Paper** and **Iris**. Each works with all three theme settings.
- **Language**: **Automatic** (your browser's language), English, or 中文.
- **Text size**, **Compact mode**, and **Thinking blocks**, which sets how the agent's reasoning is shown.
- **Tool steps** groups steps by default (**Collapsed**). Choose **Show all** to see individual steps in the [conversation](/docs/sessions/).
- **Enter key** controls whether Enter sends or starts a new line.
- **Single-key shortcuts** lets you turn off shortcuts such as C, J and K, or G then I. Shortcuts with ⌘ or Ctrl still work.
- **Sound when a turn finishes** and, on Android, **Vibrate when a turn finishes**.
- **Block page zoom**, on phones, which stops the page from zooming, for example when you tap a text box on an iPhone.

These settings are stored in this browser, so each browser and phone keeps its own.

## Help and feedback

Open the account menu and choose **Help & feedback**. The sign-in page has the same link. It points you to the right place:

- **Bugs and feature requests** go to the project's GitHub issues. Issues are public: don't paste session content, tokens, or keys.
- **Account problems, quota requests and abuse reports** go by email to the people who run the hub, if the hub has a support address set up.

**Details to include** lists your account ID, the hub version, and the Web UI version, with buttons to copy them. Nothing in this dialog is sent to the hub; it only opens links.

## Related

- [Inbox and to-dos](/docs/inbox-todos/)
- [Sessions and approvals](/docs/sessions/)
- [Notifications](/docs/notifications/)
- [Troubleshooting](/docs/troubleshooting/)

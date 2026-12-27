---
title: Notifications
description: Get a push notification or an email when a session needs your approval, hits an error, or finishes, even when Anycon is closed.
---

Sessions keep running after you close the tab. Notifications tell you when one needs you, so you don't have to keep checking. This page shows how to turn on push in each browser, add Anycon to your phone's home screen, choose what you hear about, and fix notifications that don't arrive.

## Before you start

- **The browser is paired with a node.** Push belongs to a paired browser, so pair or unlock at least one node in it first. See [Pair browsers and phones](/docs/devices/).
- **The hub is served over https.** Browsers only allow push on secure pages. The public hub is.
- **On iPhone and iPad, add Anycon to the home screen first.** Push only reaches web apps on the Home Screen there. See [Add Anycon to your home screen](#add-anycon-to-your-home-screen).
- **Notifications come from your node.** The node decides when something happened and asks the hub to notify you. If the machine is asleep or offline, nothing is sent.

## Turn on push in a browser

1. Open **Account settings → Notifications**. The account menu has a shortcut, **Notification settings**. You can also answer **Turn on notifications** right after pairing, or press **Turn on** in the blue banner *Notifications are not enabled in this browser*.
2. Under **Push on this browser**, press **Turn on push** and allow notifications when the browser asks.
3. Press **Send test push**.

You should see a system notification titled *Anycon test push* within a few seconds. If you don't, see [When notifications don't arrive](#when-notifications-dont-arrive).

Push is set up per browser. Do this on each browser and phone where you want notifications. **Other browsers with push** lists the rest; **Remove** stops push to one of them.

## Add Anycon to your home screen

The Web UI can be installed like an app: it gets its own icon, opens without the browser's address bar, and on iPhone and iPad it can receive push.

- **iPhone and iPad**: open the hub in Safari, tap Share, then Add to Home Screen. Open Anycon from the new icon, sign in, and pair or unlock your node there. The home-screen app may keep its own storage apart from Safari, so it can ask you to unlock again.
- **Android**: in the browser menu, choose the option to add to the home screen or install the app.
- **Desktop**: browsers that install web apps offer it in the address bar or the menu. This is optional; push works in a normal tab too.

Where the system supports it, Android for example, long-press the icon for two shortcuts: *Add a to-do* and *Inbox*. Where it supports badges, the icon shows how many things are waiting for you.

## Choose what you are notified about

**What to notify** on the same page has a row for each kind of event, with a **Push** and an **Email** switch. The choices belong to your account, so they apply to every browser.

| Row | When it fires | Push | Email |
| --- | --- | --- | --- |
| **A session needs your approval** | An agent asks before running a command or editing a file | On | On |
| **A session hit an error** | A session stops with an error | On | On |
| **A device asks to join a node** | A new device asks to be approved from a paired one ([Devices](/docs/devices/#approve-a-new-device-from-one-you-already-have)) | On | On |
| **Security alerts for a node** | A device joined, the node password was mistyped 3 times, locked, or changed, or access settings changed | On | On |
| **A session you asked to be notified about finished** | A session you marked [Notify when done](#get-notified-when-one-session-is-done) finished | On | — |
| **Your twin has a question** | [Twin](/docs/twin/) needs your answer | On | — |
| **A flow is waiting for you** | A [flow](/docs/flows/) needs your answer or paused for a reason that needs your attention | On | — |
| **A turn finished** | An agent finished its reply | On | — |
| **A session went idle** | A finished session sat unread for a while | Off | — |

The table shows the defaults. The flow row appears once a paired node supports flows. Two node settings under **Node settings → Limits** shape the last two rows. **Notify when a turn finishes** is *Only when nobody is watching* by default: if the session is open on any of your devices, no notification is sent. **Remind about unread results after** sets how long an idle session waits before *A session went idle* (30 minutes by default).

A notification shows the session's title and the node's name. Your device fills these in from what it has cached: the push message itself carries no session content. Tapping an approval notification opens **Inbox** with that request expanded. There is no Allow button on the notification on purpose, so you always see what you are approving. Device and security notifications open **Node settings → Access**. A flow notification opens the to-do that started the run. Open **Flow runs** there to answer a question or check why the run paused.

While Anycon is open in front of you, you get a message inside the page instead of a system notification. A tab in the background stops counting as open after about 30 seconds.

## Email notifications

Email covers the first four rows of the table. It is sent only when:

- the hub is set up to send email, and your account has an email address;
- none of your browsers is online, because the email is for when you aren't looking.

At most one email per kind is sent every 10 minutes. It names the node and links to the page, without any session content. If the **Email** switches are greyed out, the page says why: the hub can't send email, or your account has no address yet. Add one under **Account settings → Profile → Link an email**.

## Get notified when one session is done

For a long task, mark the session instead of turning on every *A turn finished* notification.

1. Open the session and press the flag button **Notify when done** in the top bar. On a phone it is in the **More** menu at the top right. Session lists on the project page and node home have the same flag.
2. A line above the message box confirms it, for example *You will be notified when this session finishes.*

Anycon notifies you once when the session has really finished, including any background work the agent started, and then clears the mark. It does this even if you have the session open. **Cancel reminder** removes it. If you stop a turn yourself, the mark stays for the next one; if the session hits an error, you get the error notification instead. The node has to be online to set or clear the mark.

For turns you are watching, **Account settings → Appearance** can also play **Sound when a turn finishes**, and on Android **Vibrate when a turn finishes**.

## On a self-hosted hub

A hub you run yourself sends push without extra setup as long as it is served over https; email needs SMTP settings. See [Run your own hub](/docs/self-host/).

## When notifications don't arrive

Start with the status next to **Push on this browser**:

| Status | What to do |
| --- | --- |
| **Blocked** | Notifications are blocked for this site. Allow them in the browser's site settings, then reload the page. |
| **Not supported** | The page says why: open Anycon through its https address, use a browser with web push, or on iPhone and iPad open it from the Home Screen. |
| **Unavailable** | The hub has no push keys. Ask whoever runs it. |
| **Off** | Press **Turn on push**. Signing out turns push off for that browser, so turn it on again after you sign back in. |

If the status is **On**, press **Send test push**:

- **The test arrives, real notifications don't.** Check the row's **Push** switch. Check whether you were watching: an open session on any device counts, and *A turn finished* skips it. Check that the node was online when it happened (`anycon doctor` on the machine).
- **The page says the push service no longer knows this browser.** Press **Turn off push**, then **Turn on push**.
- **The test doesn't arrive either.** Check the system's notification settings and focus modes for the browser or the home-screen app.

Right after you leave Anycon on an iPhone, notifications can be late: iOS freezes the app before it can tell the hub it has gone, and the hub starts pushing once that connection closes. Anycon also sends at most one notification per session and kind each minute.

If none of this helps, see [Troubleshooting](/docs/troubleshooting/).

## Related

- [Inbox and to-dos](/docs/inbox-todos/): where approvals and other waiting items collect.
- [Sessions and approvals](/docs/sessions/): answering permission requests.
- [Privacy and security](/docs/privacy/): what the hub sees when it sends a notification.

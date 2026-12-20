---
title: A day's decisions, cleared in one elevator ride
description: The doors close on a permission request. By the lobby the tests are running again and you’ve sent a copy fix back with a note.
order: 7
date: 2026-12-15
cover: /blog/a-days-decisions-in-one-elevator-ride/cover.webp
coverAlt: Screen light on a hand holding a phone in an elevator, with no legible text
---

The elevator doors close and your phone buzzes. You check a command, tap Allow and open a small patch. Someone mixed up import and export. You send it back with a note before the doors open.

**When the agent does the coding, you can make the call from your phone.**

Open Inbox in Anycon and the decisions waiting on you across your selected machines are on one page. You can see who needs permission, which plan needs a look and which patch is ready for review.

Before you left, an agent on the laptop was editing the wording on a file picker. A session on the workstation was chasing a failing upgrade test. In the elevator, the workstation gets your attention first.

## What earns a tap

The test is blocked on a command. The copy change can sit for a minute. Answer the request and the workstation can be busy again for the rest of the ride.

Permission requests, plans and questions from agents show up under Now. Open a request to check the machine, project and full command. When the agent supplies a working directory, the card shows that path too.

The directory earns its screen space. You recognize the test name immediately. Then you spot the checkout you keep around for the previous release. Good. This failure happens during an upgrade. You want to start from the old version.

The very same command on the current branch could come back green and tell you nothing about the bug. A notification can get your attention. Seeing where the command will run gives you a reason to tap Allow.

And if there’s another request waiting, it gets selected after you answer. No need to retrace your steps through a list of machines to see who else needs you.

![A command expanded under Now in the mobile Inbox, with finished to-dos under To review](/blog/a-days-decisions-in-one-elevator-ride/fig-1-en.webp)
*Check the working directory before allowing the command. The file picker can wait.*

## A one-line diff fits on a small screen

Some things can wait. That file picker patch, for instance. It’s in To review with the other finished work from your to-do list. You could leave it there until you’re back at a desk. For a copy change, you might as well have a look.

Tap Open the review page. Up top, under Result, the agent reports that it changed the prompt you see after selecting a file. That sounds right. Scroll down to the diff and there’s the old line in red, right next to the proposed replacement.

The old line said “Read from disk.” The new one says “Save to disk.” There’s the problem. You could have read the summary all the way to the ground floor and missed it.

Picture the click that comes next. You’ve picked a local backup to import into the app. Now the dialog is asking you to save something to disk. You’d hesitate too. The last thing you want to do is overwrite the backup you just selected.

Tap Needs more work… and give the agent the distinction it missed.

> Other direction. You’re reading from the file into the app. Keep the second half. It tells you where the data will end up.

If the change reads well, tap Approve. Or maybe the button next to the prompt already says everything the dialog needs to say. Drop it lets you abandon the to-do.

![Result above the diff and the actions Approve, Needs more work… and Drop it](/blog/a-days-decisions-in-one-elevator-ride/fig-2-en.webp)
*The summary sounds right. The diff shows that “Read” became “Save”.*

A database migration deserves a chair, a big monitor and a copy of yesterday’s schema. For a line of copy you’ll read on a phone, you happen to have an excellent test device in your hand.

Try reading the revised prompt with your thumb over the button. Can you tell which copy of the file is about to change? That’s the entire review for this patch. A full transcript of how the agent found the right string in the translation files wouldn’t help you answer it.

Out on the sidewalk, a related thought occurs to you. It would help to see the filename before committing to the import. You can jot that down in To-dos while you still remember the exact moment you wanted it, and hand it off to an agent from there.

Everything you’ve used fits in a browser tab. There’s no native app to install. Add Anycon to your Home Screen and [turn on push notifications](/docs/notifications/) to get that buzz when a command needs your approval.

Next time you’re waiting for the elevator, open [hub.anycon.ai](https://hub.anycon.ai) on your phone and see what’s under Now.

[Next up](/blog/your-subscription-sleeps-eight-hours/), what could your subscription be doing while the phone is on the nightstand?

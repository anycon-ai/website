---
title: The Mac mini at home writes it. The Linux box at work tests it.
description: Linux can reproduce the bug. Your Mac has the agent you want to use. Which machine gets the session?
order: 10
date: 2026-12-15
cover: /blog/two-machines-one-crew/cover.webp
coverAlt: A beam of light connects a Mac mini and a Linux workstation on distant desks
---

You run the tests on the Linux box at work. File not found. They pass on the Mac mini at home, which is also where you’re signed in to Claude Code.

**Give each machine the job it’s best at and you’ve got a crew.**

In Anycon the agent on your Mac can edit the Linux checkout and run the failing test right there on Linux. The Linux box doesn’t even need an agent installed.

Suppose the file turns out to be called `Parser` and the import says `parser`. The interesting question is whether changing that lowercase letter buys you a green test on the machine that complained.

## The checkout gets the session

Start a session in the project on Linux. Look in the agent picker for Claude Code with the Mac mini’s name beside it. That’s what a [Mirror connection](/docs/mirror/) gives you.

![Claude Code in the Linux project’s agent picker, marked Mirror and identified by the Mac mini’s name](/blog/two-machines-one-crew/fig-1-en.webp)
*The mirror icon identifies Claude Code on the Mac mini. The project stays on Linux.*

The session belongs to the Linux box. File reads, edits and shell commands happen there. If an operation needs approval under the session’s permission mode, that request comes from the project side too. “Run it again” means run it in the environment you’ve spent all morning trying to understand.

The Mac runs the agent process. Files read in the session, command output and your messages enter that process and go to the model provider under the Mac’s login.

The stack trace still names the paths you’ve been staring at all morning. If the case theory falls apart, you can follow those paths straight into the test setup without translating between directory layouts.

Give the agent the exact command that failed. Ask it to reproduce the error before touching the import, then run the same command after the edit. Same directory, same compiler, same test data. You’ve reduced the difference between the two runs to a single letter.

That’s a particularly useful result when you’re maintaining a small open source tool. The next time someone reports the same error, you can point to a change you actually tested on the platform where it broke.

There are days when the whole job belongs at home. Say you’re sorting through your backlog on Linux and you want the Mac to check the docs for a different repo that lives there. With a separate Twin link, your Twin on Linux can dispatch the job to the Mac and get the result back. You choose on the Mac which projects to offer and which agent to use for that link.

## Sometimes all you need is the test

A few weeks later you’re on the Mac adding another parser to the same tool. You’re happy writing and testing on macOS. You’d also like to catch that particular mistake before the next release. Give Linux a place in the flow.

Add a [check step](/docs/mirror/) to a flow of your own. When you start the flow on the Mac, pick the Linux box for that step. The earlier steps can run on the Mac as usual.

When the run reaches the check, the Mac sends over the commit for that step. Linux runs its own check command of the same name in a temporary worktree and sends back the result and the tail of the output. Imagine the Mac build passes and the Linux step fails. Expand that step in the run. There, at the bottom of the output, is the name of the parser you just added, right alongside “file not found.” This time you know which letter to look at before you’ve even opened the source file.

![A check step in a running flow with the Linux workstation’s name alongside it](/blog/two-machines-one-crew/fig-2-en.webp)
*This run started on the Mac. Expand the Linux check to read the end of its output.*

There’s an important detail beside the result. The step names the machine that ran it. When you’re looking at a passing test, you can tell whether it passed in the environment that exposed the original bug.

The same arrangement works for packaging. Keep the macOS build tools on the Mac and the Windows toolchain on a Windows box. Send the same change through a build on each. If the Windows build fails, start with the output from that step while you still have the patch in front of you.

For separate views of the machines at home and at work, group them in Spaces.

Start by bringing up one hub container with the [self-hosting guide](/docs/self-host/). Substitute your own domain below.

```sh
docker run -d --name anycon-hub -p 127.0.0.1:8900:8900 -v anycon-data:/data -e ANYCON_PUBLIC_URL=https://hub.example.com ghcr.io/anycon-ai/hub:2027.1.0
```

Connect both machines to [the same hub](/docs/spaces/), pair them and pick the project that only breaks on one of them.

[Next up](/blog/remote-development-without-a-vpn/), leave both machines behind and go from clone to pull request on the train, without a VPN.

---
title: From clone to pull request without touching the machine, or a VPN
description: You spot a bug on the train. Your Mac is at home and it doesn’t even have the repo yet. By your stop, you’ve opened a pull request from your phone.
order: 11
date: 2026-12-15
cover: /blog/remote-development-without-a-vpn/cover.webp
coverAlt: A passenger looking at a phone by a train window at night, a line of light reaching a computer in a distant window
---

You’re on the train reading your own blog. Tap Install in the table of contents and the heading disappears under the sticky header. Your Mac mini at home is connected to Anycon. You haven’t even cloned the blog repo there yet.

**Remote development shouldn’t start with network setup.**

Open Anycon in your phone’s browser and paste in the repository URL. By your stop you could be tapping that same link in a preview, looking at the entire heading and reading the pull request for the fix.

The checkout, the running site and the branch are all on the Mac. You did the whole job from the phone you found the bug on.

## The Mac makes the connection

You can reach a website from the train. Getting a connection into a machine behind your home router is a different proposition. If the first step in fixing a CSS bug is looking up the model number of that router, the header is probably going to stay broken until the weekend.

With Anycon the Mac makes an outbound connection to a small relay called a hub. Your browser connects to the same hub from the other end. That’s where the two meet.

The Mac needs no public IP or inbound port. You can leave port forwarding alone. The entire client on your phone is a web page. There’s nothing to install and Anycon leaves your phone’s VPN slot free.

![The development machine and phone both connect out to the hub, with VPN, public IP and port forwarding crossed out](/blog/remote-development-without-a-vpn/fig-1-en.webp)
*Both devices dial out to the same hub. Your home router needs no changes.*

Use the public hub or pick a location both devices can reach and [run your own hub](/docs/self-host/) in a single container.

## Start with a URL

Select your Mac in Anycon on your phone and tap New project. For a quick experiment you could pick Empty project. For code already on the Mac, choose Existing folder and tap Link folder to work with the files where they are.

For the blog, choose Clone from Git. Paste the address into Repository URL and tap Clone. The Mac fetches the repo using its own Git credentials. You can follow the progress on your phone.

![The New project choices on a phone, Empty project, Clone from Git and Existing folder](/blog/remote-development-without-a-vpn/fig-2-en.webp)
*Choose Clone from Git and the development machine fetches the repository.*

Open the project and tap New session. Give Claude Code a branch of its own with New worktree. Send the agent the article URL and the steps you just took on the train.

> Open this post at phone width and tap Install in the table of contents. The fixed header covers the section heading. Make the whole heading visible after the jump. Keep the spacing between sections the same when you scroll down the page.

Close the browser to pull up your ticket. The session keeps running on the Mac. When you come back you can read what the agent found and answer any permission request waiting for you, right on the phone.

## Test it on the device that caught it

Once the agent starts a dev server, [open the preview](/blog/agents-belong-where-the-code-lives/) from the session and tap Install again.

There’s the heading. Scroll down to the next section, though, and there’s a suspicious amount of white space above it. Open Changes, choose Against base and tap the stylesheet to see the diff.

Suppose the patch adds a top margin to every heading. That explains the gap. You can give the agent a much narrower target now.

> Change where the browser stops when you follow a link to a heading. Leave the margins in the article alone.

Try both gestures again. Tap the link and the heading lands just below the navigation bar. Scroll through the article and the spacing looks right.

Tap Ask agent to commit. Once the commit is in, tap Create PR to ask the agent to push the branch and open a pull request. Back in Changes you can see the status of the pull request. Open it and check the description against the two things you just verified on the train. Following a link reveals the heading. Reading straight down the page preserves the original spacing.

When you get to your hotel, you can also join from a terminal on another computer with `anycon connect https://hub.anycon.ai`.

Before your next trip, run this on your development machine and choose the public hub. Follow the [setup wizard](/docs/install/) to pair your phone.

```sh
anycon init
```

At your destination, open [hub.anycon.ai](https://hub.anycon.ai) on your phone and pick a repo you haven’t cloned yet.

Go back to [the opening essay](/blog/stop-operating-your-agents/) with one question in mind. Which calls on the way from clone to pull request really needed you?

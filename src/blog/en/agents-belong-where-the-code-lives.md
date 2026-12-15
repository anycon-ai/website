---
title: Agents belong where the code lives
description: You can clone the repo anywhere. The one ancient row that breaks the layout is still in the database under your desk.
order: 9
date: 2026-12-15
cover: /blog/agents-belong-where-the-code-lives/cover.webp
coverAlt: A line of light runs from a small computer on a desk to a phone in the distance
---

You clone the repo into a fresh cloud environment and ask an agent why half the checkout button is missing. Every order looks fine. The one row that breaks the layout is in the database under your desk.

**Run the agent where you can reproduce the bug.**

With Anycon you can pick up your phone and give the job to Claude Code or Codex on your development machine. The agent works in your real checkout with the local database you use every day. When the patch is ready you can try the button on the very phone that exposed the problem.

## What the clone left behind

Look at the old test order. No recipient name. A paragraph of pickup instructions jammed into the address field. An unbroken URL for a map pin at the end of it. Open that order on a narrow screen and the right edge of the button disappears.

The seed data in the fresh checkout has a name for every recipient and addresses that fit comfortably on a single line.

Try building a synthetic fixture. Type an address of roughly the same length and the text wraps neatly. Now you’re debugging a difference between two sets of test data before you’ve had a chance to look at the CSS.

On the original machine you can start with the broken case and change one thing at a time. Shorten the URL. Put it back and fill in the recipient name. See which edit brings the button back. You can give the agent those experiments in the same message that describes the bug.

There’s more to that page than the contents of an orders table. The name of the pickup location comes from a staging service on the internal network. Your development box has access. The credentials are in place. The dependencies are installed. The command you use to bring up the app works there today.

The same argument applies to an image pipeline. If a photo comes out with a strange color cast on a particular GPU, the first comparison you want is the original photo on that GPU with exactly the tools you used when you saw the problem.

## Leave the environment in place

The piece you take with you is a browser. The machine running the agent makes an outbound connection to a small relay called a hub. Your phone connects there too. You don’t need to open an inbound port on the development machine or set up a VPN for the trip.

![An end-to-end encrypted connection between your phone and the development machine, with the hub routing ciphertext](/blog/agents-belong-where-the-code-lives/fig-1-en.webp)
*The phone and the development machine are the endpoints. The hub relays ciphertext.*

Send “try the old order again” from your phone and the session on your machine can get back to work. Close the browser while you’re busy and the session keeps running.

Session history stays on your machine. The client and daemon use end-to-end encryption. The hub routes ciphertext and only sees metadata, including which devices talk to each other, when, and how many bytes they exchange.

**The Web UI’s code is served by the hub. Using the Web UI therefore means trusting the operator of that hub.** You can [run your own hub](/docs/self-host/) in a single container or use the CLI you install yourself. The agent still sends content to its model provider as usual. See the [privacy model](/docs/privacy/).

## Back to the button

Once the agent starts a dev server on your machine, [open the preview](/docs/preview/) from the session on your phone. Pull up the failing order. Same long address, same URL, same screen width. See if you can reach the button with your thumb.

![A phone showing the development machine’s live preview, with the entire button visible below the long address](/blog/agents-belong-where-the-code-lives/fig-2-en.webp)
*Same order, same URL. The link wraps and the whole button fits on the screen.*

Rotate the phone, turn it upright again and try opening the keyboard. A layout can look fine at the right width in a desktop browser and still be awkward to use when the keyboard is taking up half the screen.

Try the short address too. A fix that forces the button onto its own row for every order might look reasonable on the long one and waste a lot of space on the rest. Both examples are already in the database. You can check them on the train without asking anyone to deploy a preview build.

The final check uses the same row, the same services and the same device that produced the original screenshot. Only the patch has changed.

Pick the machine where you can reproduce the bug most easily. Run this there.

```sh
anycon init
```

[Next up](/blog/two-machines-one-crew/), what if the checkout and your favorite agent are on different machines?

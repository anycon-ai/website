---
title: Your subscription sleeps eight hours a night
description: You have a flaky test, a hunch about time zones and a subscription you already pay for. Which part needs to wait for breakfast?
order: 8
date: 2026-12-15
cover: /blog/your-subscription-sleeps-eight-hours/cover.webp
coverAlt: A monitor glowing above an empty chair at night
---

You pay for a coding agent every month. Today it sat idle through meetings, lunch and the train ride home. At bedtime you remembered a flaky test and put it on tomorrow’s list.

**Your agent can work the night shift on the subscription you already pay for.**

Give that test to Twin in Anycon tonight. Picture sitting down tomorrow with a pair of test names and a command line. Run them in the order given and the test fails. Reverse them and it passes. You can go straight to looking for the test that changed the time zone and forgot to put it back.

Anycon runs the agent CLIs you’re already signed in to on your machine. If you use Claude Code in a terminal there, Twin can dispatch a to-do to that installation of Claude Code. Anycon doesn’t resell tokens.

## Capture the hunch during the day

The date test passes on its own. Run the whole suite and sometimes it fails. Your working theory is that an earlier test sets the time zone and forgets to put it back. Proving it involves shuffling the execution order until you find a small enough set of tests that still trips the bug.

You can describe that search on the train. Start with the date tests. Once you have a failure, drop half the cases and run the rest again. If the problem disappears, put those cases back and try dropping the other half. Keep the failing order around so you can test the next theory against it.

A single run takes about as long as a trip to the kettle. The interesting work is figuring out what could leak between tests. The part that eats your evening is waiting for each run to finish so you can decide which subset to try next.

Put the hunch in To-dos on your phone. Add the bit that will make the result useful to you in the morning.

> Look for an order dependency in the date test. Try to find the smallest set that reproduces it. Leave the commands and the outcome in each order. Hold off on changing the implementation.

![An illustrative day with stretches at the keyboard interspersed with sessions started by Twin](/blog/your-subscription-sleeps-eight-hours/fig-1-en.webp)
*An illustrative day. Sessions started by Twin can continue while you’re away from the keyboard.*

Before bed, click Give to Twin. It can start a session while you’re away. Close the browser and the session keeps running. If a permission request comes up, Twin leaves that decision to you.

You can set [Daily dispatches](/docs/twin/) to put a ceiling on how many jobs Twin starts each day. Start with the one result you’d most like to see at breakfast.

## The middle-of-the-night “continue”

Say you already started a flow by hand after dinner, approved the plan and left it building a patch. Halfway through a step, the agent hits a usage limit. The reset time it reports is in the small hours of the morning.

Leave the phone on the nightstand. The flow pauses. Shortly after that reset, Anycon [picks up the work](/docs/flows/) in the same session. The working tree is still there. The agent can carry on with the step you left it working on.

## A report worth opening over coffee

Here’s another candidate for the evening shift. Suppose you maintain a CLI and the getting-started guide has drifted a bit. Ask the agent to compare the examples against current help output. For each stale invocation, put the original line next to a suggested replacement.

Picture that report under To review in Inbox tomorrow. You can see right away that one old flag needs to stay because that section still covers the previous release. You might actually enjoy making that call with a cup of coffee in hand.

![The morning’s To review list with a test reproduction and a comparison of documentation examples](/blog/your-subscription-sleeps-eight-hours/fig-2-en.webp)
*Try the reproduction command first, then check the outdated examples one by one.*

In both cases you can describe exactly what you want to open tomorrow. A pair of commands you can paste into a terminal. An annotated list of examples you can check against the release notes.

Try the following test on the jobs left over from today. Write the first line of the report you’d like to get back. “These tests fail when run in this order.” “This example still uses a flag the current binary rejects.” If you can finish the sentence with a blank for the agent to fill in, you have a good candidate for tonight.

Now picture getting that answer before you open your editor. You could spend the first uninterrupted stretch of the morning fixing the shared state or deciding which releases the docs should support.

Tonight, take one item from To-dos, write down what you want back by breakfast and click Give to Twin.

[Next up](/blog/agents-belong-where-the-code-lives/), what’s on that machine that makes it such a good place to leave an agent running?

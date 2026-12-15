---
title: Stop operating your agents
description: Look through yesterday’s prompts. How many of them could you have written before the agent even started?
order: 1
date: 2026-12-15
cover: /blog/stop-operating-your-agents/cover.webp
coverAlt: A developer facing a row of lit workbenches, each busy with a different job
---

How many times did you type “continue” yesterday? The agent writes the code now. You still have to watch the terminal to know when to type it.

**The agent does the work, and you make the calls.**

Open Anycon and start with the calls that need you. There’s a patch ready for review and a plan waiting for approval. One line in the plan jumps out. Remove the deprecated flag from the CLI.

You know something the agent missed. Your release script still uses that flag. Keep it for another release.

That interruption was worth it. The one where you told an agent to send review comments back to the author could have been settled before either agent started.

![Three panels showing a task handed off, work in progress and a decision coming back to you](/blog/stop-operating-your-agents/fig-1-en.webp)
*Describe the result, let the agents work and make the calls that need you.*

**Hand it off.** Give the job a home in [To-dos](/blog/a-twin-for-the-work-you-repeat/). “Find every script that still uses the old flag. Show the filename and the replacement invocation.” You’ve described something you can check when it comes back, even if you have to leave the keyboard right now.

**Let it run.** For recurring work, [Twin](/blog/a-twin-for-the-work-you-repeat/) can decide when to start an agent session. For a bigger change you can start a [flow](/blog/one-plans-one-builds-one-reviews/) on a to-do. One role plans the work, another builds it, another reviews it. Review notes can go straight back to the builder. You can spend that time checking which releases still need the old flag.

**Make the call.** [Inbox](/blog/a-days-decisions-in-one-elevator-ride/) brings you permission requests and work that’s ready for review. Open the diff. Check the command the release script is about to run. If it still has to work with an older binary, send that requirement back to the agent.

## Which messages actually needed you?

Try reading just your side of yesterday’s transcripts. Cover up the filenames and the project names. See how many messages you could paste into a completely different session tomorrow.

“Go ahead with the plan.” “Take the next item.” “Here’s what the reviewer said. Can you fix it and run the tests again?”

Here’s a useful test. Could you have written the reply before the agent asked the question? If so, you already knew how you wanted the work to proceed. You just happened to be the person responsible for noticing when to move it along.

Now try the same test on the decision to keep the old flag. The release script is easy enough to fix. But an older binary is still available on the downloads page, and the installation instructions point to the latest docs. Try those instructions with last month’s build and you get an unknown option error.

You could maintain versioned docs. You could accept both spellings for a while. You could decide that supporting an old release is worth the extra test coverage but maintaining another set of docs is a commitment you can’t make.

That’s a much better use of a morning than waiting to type “next.”

## When you’re the entire project

You know the kind of issue that stays open for months on a solo project. You can describe the fix in a sentence. You know where to start looking. What keeps you from picking it up is the prospect of having to turn up for every handoff until the patch lands.

Picture doing this in an office. You pull up a chair beside the developer working on the fix. When they finish, you carry the diff over to a reviewer. You pull up another chair. If the review turns up a bug, you’ll be the first to know. You’re still sitting there.

A surprisingly easy job to give yourself when all the desks fit on a laptop.

Even on a solo project you can have a crew. The person who knows why the program exists can spend an uninterrupted hour trying the old install command on a clean machine. Meanwhile there’s a plan for getting through the rest of the scripts and getting each change reviewed.

Look at the difference in what you bring back to the next session. Instead of a request to run the tests, you’ve got a failing invocation from a release you actually intend to support. It belongs in the test suite. You know exactly what to ask for.

Where would you feel uneasy getting out of that chair? If it’s the prospect of coming back to a branch that’s already upstream, start with [who gets to click Allow](/blog/everything-except-allow/). If it’s the second pair of eyes, take a look at [who gets the review](/blog/the-writer-should-not-be-the-reviewer/).

![Ten essays on Twin, permissions, flows, roles, rules, mobile review, subscriptions, local development, multiple machines and remote development without a VPN](/blog/stop-operating-your-agents/fig-2-en.webp)
*Ten more posts, from your first recurring task to opening a pull request on the road.*

Pick something you did three times this week. Write down the opening prompt you could have typed from memory.

[Next up](/blog/a-twin-for-the-work-you-repeat/), give that prompt a weekday of its own.

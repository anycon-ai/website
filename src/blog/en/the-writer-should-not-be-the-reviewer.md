---
title: The model that wrote it shouldn't be the one that reviews it
description: The writer can explain exactly how the lock gets released. A reviewer might ask what happens if the writer dies.
order: 5
date: 2026-12-15
cover: /blog/the-writer-should-not-be-the-reviewer/cover.webp
coverAlt: Two hands in different colors over one sheet of paper, one writing and one holding a red pen
---

You ask the model that wrote your cache to review it. It walks through acquiring the lock, writing the file and releasing the lock. Looks fine. A different reviewer might start with a power cut halfway through the write.

**Let one model write the code and another look for what it missed.**

In Anycon you can have Claude Code build the cache and Codex review it. Start a Plan, build, review flow, assign Builder and Reviewer to different agents and pick a model for each.

You want two ways into the same patch. Follow the function from top to bottom and you can check that every return path releases the lock. Start with the next invocation of the program and a different question comes up. Who removes the lock file left behind by a process that died last night?

## Give the reviewer a testable claim

Say the tool gets used from several terminals at once. You want the cache to make the common case fast, and you want readers to get a complete result even if something goes wrong during a write.

Try putting this in Done when for the write path.

> Interrupt a write. Open a new shell. The next invocation can still read the last complete version of the cache.

There’s no mention of a lock in there. The builder could write to a temporary file and rename it, or come up with a different strategy entirely. The reviewer has a way to evaluate either patch.

In the built-in flow the reviewer gets the acceptance criterion for the current item and the changes made for it. That’s enough to start asking questions about the behavior you actually want, even when the code takes a route you didn’t expect.

![The start form with separate agent choices for Planner, Builder and Reviewer](/blog/the-writer-should-not-be-the-reviewer/fig-1-en.webp)
*Pick an agent for each role. Here Claude Code builds and Codex reviews.*

## Pick each role separately

Planning is a good place to spend a little more thinking time. Can you rebuild the cache from scratch? Should readers keep using stale data during a rebuild? What should a fresh install do if the very first write gets interrupted?

Once you’ve settled those questions, you might have a favorite fast setup for the relatively mechanical work of adding a test to the write path. Keep it. You can swap out the reviewer without disturbing the way you build.

The built-in flow already tries to pick a different kind of agent for review. You can also choose explicitly. Each role has its own agent, model and thinking level. If you have a particular pair of models in mind, look at the model selection under each role in the [start form](/docs/flows/).

![Separate lines from the three roles to their assigned agents, with different agents building and reviewing](/blog/the-writer-should-not-be-the-reviewer/fig-2-en.webp)
*Two agents read the same acceptance criteria from different sides of the change.*

Imagine a couple of review comments you might get back. One points out that an early return skips the cleanup at the bottom of the function. The other suggests killing the process in the middle of a write and trying to read the cache from a new shell.

Both are worth having. The second one is particularly nice because it leaves you with a test you can run against the next implementation, even if you throw the locking scheme away entirely.

Try it once with a full cache and again with an empty directory. You might discover that the first write has a failure mode all its own.

For example, your recovery code might happily fall back to the previous file when a write gets interrupted. On a fresh install there is no previous file. The reader sits there waiting for one. That question from the planning step just turned into a reproducible bug.

Here’s a useful way to pick a reviewer for your own repo. Take a bug you already fixed and show the model the original change and the requirement as it stood at the time. Leave out the fix. Look at the tests it suggests running.

A particularly valuable suggestion is one you’d want to keep in the suite even after a rewrite. In this case you could run the interrupted write test against every future version of the cache, regardless of which locking primitive the builder picked.

The agent holding the pen can even live on [another machine](/blog/two-machines-one-crew/).

Next time you start a flow, switch Reviewer to another provider’s agent and choose a different model from the one doing the build. Give it the acceptance criterion that worries you most.

[Next up](/blog/it-remembers-why-you-said-no/), what to do when you keep leaving the same review comment.

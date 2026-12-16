---
title: It can do everything for you except click Allow
description: You asked an agent to wrap up a patch before lunch. Did that include pushing the branch?
order: 3
date: 2026-12-15
cover: /blog/everything-except-allow/cover.webp
coverAlt: A translucent hand hovers over a lit button as your hand presses it
---

You leave an agent to wrap up a patch over lunch. When you get back, the branch is already upstream. You meant to check the fixtures before anyone else built against them.

**Knowing where an agent will stop makes it easier to let it run.**

Give the patch to Twin in Anycon. You can come back to a local branch to review. If Claude Code sends a permission request, it lands in Inbox. Twin can’t click Allow. It can’t turn the request down for you either.

Take a request to regenerate the test fixtures. Most days you’d be happy to let that command run. Today you changed the API and a compatibility test went red. The old fixture is your record of what a client running the previous release expects.

Generate the expected output from the code you just changed and you could write the bug straight into the answer key.

You want the agent free to chase the failure down to a particular line. When a request to replace the evidence comes in, you want a turn.

## Where the work can start

Think about the repos on your dev machine. There’s a scratch project where you’re trying out a new parser. There’s the CLI you’re about to cut a release of. And there’s that port of the old storage layer you’d happily leave untouched until next month.

“Bring the test fixtures up to date” sounds like a very different afternoon depending on which directory you’re standing in.

Twin starts with an empty list of allowed projects. Give it just the parser repo. Even if you forget to name a project on a to-do, that’s the list it has to pick from.

Now suppose you’re cutting a release this afternoon. You’d like Twin to get through a few maintenance jobs this morning. You also want to be able to sit down at your desk without finding a whole screen of sessions in flight.

In Scope and budget, Concurrent sessions sets how many can run at once. Daily dispatches sets how many Twin can start over the course of the day. A stream of short jobs can keep a single slot busy for hours. The daily cap gives you a way to call it a day even when each job finishes quickly.

When you’re ready to tag the release, hit Pause. The sessions already running can finish. Twin holds off on starting more.

![Allowed projects, Concurrent sessions and Daily dispatches in Scope and budget, with the Pause button](/blog/everything-except-allow/fig-1-en.webp)
*One project, two concurrent sessions and five dispatches a day in this example. Pause is on the Twin page.*

## A patch can be ready before you’re ready to share it

A Claude Code session dispatched by Twin starts in a fresh worktree with “No push, no pull request” switched on. That catches the routine `git push` and `gh pr create` that might follow a successful test run.

That leaves you room for a useful experiment. Run the old fixture against the broken version and watch it fail. Run it against the fix and watch it pass. Now you have something worth putting in a review request, and you get to decide when the branch goes up.

For a change to a single conversion helper, you might expect a tiny diff. If every fixture changed with it, the branch can stay local while you find out why.

You can also check on a job that hasn’t moved. Open Run history in Twin and look for the last decision on that item. Right alongside it you’ll find the reason Twin gave.

![A decision in Run history with the reason Twin gave for it](/blog/everything-except-allow/fig-2-en.webp)
*The previous session is still running. Run history shows why Twin chose to wait.*

If a previous session is still working through the failures, let it run. If the task left it unclear which version of the interface you want to preserve, add the path to the old fixture. You can act on the reason without having to reconstruct a decision from a trail of shell commands.

Here’s a good first job to try. Take the vaguest item on your release checklist. “Get the test suite green before tagging” will do nicely.

Read it as if someone had assigned it to you. You probably have a pretty clear idea of which changes you’d happily make on your own and which would send you back to the maintainer. Changing the implementation and changing the definition of a passing test are very different ways to get a green build.

Keep that distinction in mind and try a dry run on the work you’ve given [Twin](/docs/twin/).

```sh
anycon twin dry-run
```

[Next up](/blog/one-plans-one-builds-one-reviews/), how to get a look at the plan before anyone starts writing code.

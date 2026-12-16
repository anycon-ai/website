---
title: Every weekday at nine, someone has already handed out your work
description: Monday’s dependency bump is waiting for review. You spent Sunday night nowhere near a terminal.
order: 2
date: 2026-12-15
cover: /blog/a-twin-for-the-work-you-repeat/cover.webp
coverAlt: You and a translucent double at the same desk, bent over different jobs
---

It’s Monday morning. You open Anycon and there’s a dependency bump in Inbox, along with a fix for last night’s broken test and a shortlist of local branches you could prune. You didn’t so much as open a laptop on Sunday.

**A job that repeats every morning should only need explaining once.**

You gave the recurring work to Twin in Anycon last week. Today you get to start with the results.

One branch name rings a bell. The subject of the last commit gives it away. That’s the old storage experiment. You merged the benchmark harness months ago, but you want the branch around until you’ve rerun the comparison. Keep that one. The old docs branch can go.

Last week you had to open a terminal and look up that commit yourself. You added a line to the request so the answer would be right there next to the branch name.

## A prompt that works on Tuesday

Start with the request that got you the first list. “Which branches can go?” It sounds specific until you try to act on the answer. The date of the last commit tells you how long a branch has been quiet. It tells you very little about whether the code made it into main.

You ask for merged branches instead. That picks up a release branch you still maintain. Exclude those. Now you’re down to a short list, but you still have to look up what’s at the tip of each branch.

By the end of the exchange you have a much better request.

> List local branches already merged into main. Skip release branches. Put the subject of the tip commit next to each name. Leave the branches alone.

Every line earns its place. The merge test cuts out work in progress. The release exception keeps maintenance branches out of the report. The subject gives you enough context to recognize the storage experiment. And the last sentence leaves the decision about deleting it with you.

In To-dos, make that a repeating item for nine on weekdays and [give it to Twin](/docs/twin/).

![A branch inventory in To-dos marked “Weekdays at 09:00” and “Goes to Twin”](/blog/a-twin-for-the-work-you-repeat/fig-1-en.webp)
*Each weekday at nine, a fresh copy of the branch inventory goes to Twin.*

## What happens at nine

At nine by the clock on the machine running Anycon, the daemon makes today’s copy of the item. It carries over the title, notes, project and assignment. The original stays put as a template for the next run.

Today’s copy wakes Twin for triage. For the branch report, the repository is clear and the deliverable fits in a sentence. Twin can start a fresh Claude Code session to get the list.

Now consider the broken test. You split the storage engine out into a separate repo over the weekend. Both projects are in scope and the request just says “Track down last night’s build failure.” Twin can ask which checkout you meant. If a session is already working it can wait. It can also hand a job back to you with a reason.

When the session reports back, Twin gets another look. If it considers the job finished, the default destination for that copy is To review in Inbox.

![Monday’s copy at nine, followed by triage, a session and a result in To review](/blog/a-twin-for-the-work-you-repeat/fig-2-en.webp)
*Nine is when the copy is made. The result comes back to Inbox for review.*

Close out Monday’s inventory when you’re done with it. The template is still there. You can finally close that terminal tab you were keeping around for the prompt.

On Tuesday the report might have a new entry for the dependency bump you merged on Monday. The list changed. Your instructions about release branches and commit subjects still hold. You can go straight to the new entry.

## Find the part you keep adding

Look for a pair of recent prompts that start differently and end the same way. “Chase down the flaky test” and “Find out why the build broke” might both end with “Leave the shortest command that reproduces it.”

That last line matters. Tomorrow morning you want to be able to paste a command into a shell and watch the failure yourself. A paragraph describing how to get there would send you straight back into the session for another exchange.

Try the same exercise with the branch report. Picture opening it on a phone with no checkout handy. What would send you back to the laptop? Put that detail in the request while you still remember why it matters.

Give Twin the branch inventory for the next weekday.

```sh
anycon todo add "List local branches merged into main with tip commit subjects. Skip release branches. List only, no deletions." --repeat weekdays@09:00 --twin
```

[Next up](/blog/everything-except-allow/), if an agent does ask to delete a branch, who gets to click Allow?

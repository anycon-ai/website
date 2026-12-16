---
title: It wrote down why you said no
description: “Get a failing test first.” You’ve typed it again. Where could you put that sentence so it gets there before the next patch?
order: 6
date: 2026-12-15
cover: /blog/it-remembers-why-you-said-no/cover.webp
coverAlt: An open notebook with layers of handwritten marks in the margins, no legible text
---

You type “Get a failing test first, then touch the implementation.” It’s the third time this week. New session, same correction.

**A good twin remembers why you said no last time.**

In Anycon you can turn that correction into a rule. Next week you file a to-do that just says “Fix the off-by-one date in export filenames at month end.” Open the info panel on the Claude Code session Twin started for it. Under Rules given to the agent you’ll find your instruction about the failing test.

It got there before the first edit.

## Catch the reason while it’s fresh

This time it’s a date bug. A record submitted on the last evening of the month shows up in next month’s export. By the time you’ve looked up the time zone you need for the repro, your agent is ready to edit the date conversion helper.

Hold on. Last time you saw this, the conversion was fine. The query had the wrong upper bound. You’d quite like to know where the record went missing before you start patching helpers.

That gives you two things worth saving from a single refusal. Get a repro before changing the code. And use the time zone where the failure happened, even if the developer running the test lives somewhere else.

Click Record as a rule beside the response options on the permission card. Anycon starts you off with text from this exchange. Put the reason in your own words while the example is still on the screen.

![Record as a rule beside the response options on a permission card](/blog/it-remembers-why-you-said-no/fig-1-en.webp)
*Record what the agent should do next time while the reason is fresh.*

Here’s where the distinction between “don’t edit this file yet” and “get a failing test first” starts to matter. Read the former tomorrow and even you might have trouble figuring out which file you meant. Give the latter a little context and you’ve got a convention for the project.

> For date bugs, start with a failing test in the time zone where the failure occurred. Locate the point where the record crosses the date boundary before changing the implementation.

Keep the bit about the time zone. It could make the difference between reproducing the bug locally and spending an afternoon staring at a green test.

Save it for this project. A rule you write yourself is active as soon as you save it. It lives on your machine. Twin can take the rule into account when deciding how to handle work for that project. A fresh Claude Code session it dispatches for the job gets the rule in its system prompt.

That’s a lot more useful than “do what you did last time.” Last time you were fixing a report. This time it’s a filename. The first test you want to see has the same shape in both cases.

## Make the decision precise enough to reuse

Sometimes the decision turns up as a question from Twin. Should the date in the filename follow the server clock or the person downloading the file? Check Always do this when you answer and you’ll get a chance to write down the reasoning right afterwards.

Try this wording.

> Use the browser’s time zone at download time for the date in an export filename.

The last few words carry a surprising amount of weight. Drop them and you’ve just told the agent to use the browser’s time zone for every date. An invoice still has to follow the billing office’s calendar, even when you’re on the other side of the world.

Sometimes you only spot that distinction after the patch is finished. You amended a plan, stopped a fix halfway through and explained the billing exception in a follow-up message. The useful decisions are scattered across a long transcript.

Try [Extract rules](/docs/rules/) on that session. Anycon draws proposals from those decisions. They land under To review in Rules, where you can read them before they have any effect.

Look for a proposal that got the right idea but drew the boundary too wide. “Use local time for all dates” would be a good candidate.

Pick Edit, then confirm. Narrow it down to export filenames. Only after you’ve signed off does a suggestion make it to Active.

![Proposals under To review and confirmed rules under Active](/blog/it-remembers-why-you-said-no/fig-2-en.webp)
*Extracted suggestions wait under To review until you confirm them.*

Read the revised line with an invoice open beside the export dialog. You should be able to tell which date moves with you when you travel and which stays on the billing office’s clock.

Some habits travel well across projects. You can even sync [rules](/docs/rules/) that apply to all projects across machines in the same group.

Next time you’re about to hit Deny, take a moment to click Record as a rule first. Write a sentence that will still make sense with the filename gone.

[Next up](/blog/a-days-decisions-in-one-elevator-ride/), take the decisions that still need you into the elevator.

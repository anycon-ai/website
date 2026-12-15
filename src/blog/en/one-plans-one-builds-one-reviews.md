---
title: One plans, one builds, one picks it apart
description: A CSV export passes every test and downloads the wrong orders. You could have caught the mistake while it was still a sentence.
order: 4
date: 2026-12-15
cover: /blog/one-plans-one-builds-one-reviews/cover.webp
coverAlt: Runners passing a glowing baton on a track
---

You ask an agent to add CSV export. The diff runs for pages. Every test passes. You filter for this month’s refunds, hit Export and get an entire year of orders.

**Break a big change into testable steps and give each one a builder and a reviewer.**

Start Anycon’s Plan, build, review flow on that to-do and you get a shot at catching the bug before the first edit. The planner hands you a list. Each item has a What to do field and a Done when field.

Under Done when, you spot this line.

> The number of exported rows equals the total number of orders in the database.

That would explain the green build. The query, the serializer and the tests all agree. They’re solving the wrong problem.

## The cheapest edit in the patch

Suppose the plan splits the job into selecting the orders, serializing them and wiring up the download. You change the acceptance criterion on the query to read “Export all orders matching the filters on the current page.”

You’re halfway down the next item when the word “all” starts to bother you. What about the matching orders on the next page? You can already see the bug report.

Add “including pages you haven’t visited” and approve the plan.

![The built-in outline pauses for plan approval, then runs up to three build and review rounds per item](/blog/one-plans-one-builds-one-reviews/fig-1-en.webp)
*Check the acceptance criteria at the gate before any implementation starts.*

You might have strong opinions about which orders belong in the file and very little interest in how to stream a large result set. You can put a precise condition on the query while leaving the buffering strategy up to the builder. Both decisions used to arrive in the same diff.

Try the sentence against a concrete example. A refund on page two belongs in the file. A refund from last year doesn’t. The reviewer can now challenge a patch on either count.

The builder takes the query item on its own and verifies the implementation. Now the reviewer gets a crack at the changes for that item with your amended criterion in hand. A stray pagination parameter on the query is a pretty good reason to send it back.

If the review calls for changes, the notes go into the next build round. “Drop the page limit, keep the filters” can get back to the agent doing the implementation while you’re walking to lunch. The template allows up to three rounds per item. If it runs out without a pass, the flow pauses for you.

There’s one job in this relay that’s particularly well suited to ordinary software. Given a list of approved items, a verdict and a round count, what should run next? The flow spells that out. The Anycon daemon on your machine follows the definition. There’s no agent in the middle that has to remember the rules of the relay.

## Second item, second round

Check the to-do while you’re waiting for lunch. The query has passed review. The serializer is on its second round. Expand the review step and you can see what sent it back.

![Progress on the to-do, with the query finished and the second item in its second round](/blog/one-plans-one-builds-one-reviews/fig-2-en.webp)
*The query is through review. The second item is back with the builder for round two.*

Say the reviewer found that a newline in a notes field turns a single refund into two records when you read the file back. That’s a pretty specific assignment for the next round. The builder can concentrate on how the writer quotes fields. The question of which orders to export is already settled.

After the individual items, the planner takes another look at the whole branch against the original goal. When the work lands in To review, you get to try something that crosses all those boundaries.

Put a refund with a multiline note on the second page of this month’s results. Leave the browser on the first page. Export the filtered list. Open the file in a spreadsheet and look for that refund.

It should be there exactly once. Missing? Check the page limit. Split across rows? Look at the quoting. And a sale from last year anywhere in that file takes you right back to the first sentence you edited.

You might want that experiment as a check command the next time you touch exports. Flows can also branch and run work in parallel. You can even [draft a flow of your own from a sentence](/docs/flows/).

For now, pick a to-do you’d dread getting back as a single sprawling diff. Click Let an agent handle it and choose Plan, build, review.

[Next up](/blog/the-writer-should-not-be-the-reviewer/), give the red pen to a different model.

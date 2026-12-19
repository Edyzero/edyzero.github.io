---
title: How do you check that an AI citation supports the claim?
description: A real citation can sit under a wrong answer. Four checks for retrieval-augmented generation, with recorded examples from my own tests.
short: Check the source, the support, the coverage and the refusals, one at a time.
answer: Check four things separately. Does the source exist, does it support the claim, does the answer cover the whole question, and was any refusal justified? In my tests a wrong answer had a real citation, and my automatic score counted it as a pass.
order: 2
project: evidence
published: 2026-12-19
---

## Why isn’t a real citation enough?

It only proves that the source exists. I asked a local Llama 3.2 to explain why a population total is neither a density nor a growth rate. It wrote that a population total is “the end period population minus the start period population, divided by the start period population, multiplied by 100.”

That is the formula for percentage change. The passage it cited was real and gave the formula correctly. The model attached it to the wrong idea, and when the same model reviewed the answer, it approved it.

## What are the four checks?

| Check | Ask | Who can do it |
|---|---|---|
| Source | Is the passage real and quoted exactly? | Code |
| Support | Does it say this, about this same thing? | A person |
| Coverage | Is every part of the question answered? | A person |
| Refusal | If it declined, was the evidence really missing? | Code, if you have an answer key |

Another model can help with support and coverage, but test it first against answers a person has graded. Mine approved its own mistake.

## What did my automatic score miss?

I asked 60 questions twice. The app gave the expected type of response in 104 of 120 attempts. That score only asks whether the app answered, refused or reported a conflict when it should have. The wrong answer above counts as one of the 104.

## Was search the problem?

Mostly not. The app wrongly refused 16 times, and each time the search had already found every document it needed. For one question the search did miss a document. The app answered that one both times, and got it wrong. It is the example above.

So the app held back when it had the evidence and spoke when it didn’t. Better search alone would not have fixed the refusals.

## Where would I start?

1. Let the model choose a passage, and let code attach the quote. Then a citation can’t be invented.
2. Send questions about quantities to a database. In my app those gave the expected response in 28 of 28 attempts.
3. Read a sample by hand, and include answers the score marked as passes.
4. Record wrong answers and wrong refusals separately. Fixing one can make the other worse.

## What can’t this test tell you?

The questions were written with an AI assistant and used in earlier runs, and nobody independent has graded the answers. Treat these as examples of how things fail. They don’t tell you how often other systems will.

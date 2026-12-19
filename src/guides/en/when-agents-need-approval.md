---
title: When should an AI agent ask a person for approval?
description: Let an agent read and draft freely, and ask before it changes anything others rely on. What two projects taught me about useful approval steps.
short: Before it changes anything that other people rely on.
answer: Ask before the agent changes anything that other people rely on. It can read, search and draft without asking. Show the person the exact change and the evidence for it, and tie each approval to one version, so that any later edit needs a new approval.
order: 3
project: invoice
published: 2026-12-19
---

## Which actions need approval?

| Action | Ask first? | Why |
|---|---|---|
| Search, read or summarize | No | Nothing changes |
| Draft a change | No | It is only a proposal |
| Write to a shared system | Yes | Other people will act on it |
| Pay, send or delete | Yes, every time | It may be impossible to undo |

## What should the person see?

They should see enough to disagree. In [Invoice Intelligence AI](/work/invoice-intelligence/), a reviewer sees which check failed and the two numbers that don’t match. Selecting a field shows where it was read on the page. Nobody has to reread the whole document to judge one value.

## Why tie an approval to one version?

Otherwise a person can approve one thing and the software can send another. In [Public Evidence Lab](/work/public-evidence-lab/), an approval covers one answer, its citations and that version of the data. If the data changes, the approval no longer counts.

## Can the software approve the easy cases?

Measure first. I tested two ways of reading 100 synthetic invoices, 52 of which had a planted problem. Each method recommended approval for one problem invoice. The software can’t approve anything by itself, so a person still has a chance to catch it.

## What does approval cost?

It costs people’s time, and poor reading makes it worse. With every field read correctly, the checks would have held back exactly the 52 problem invoices. With my rules reading the page, they held back 70. With Llama 3.2, they held back 86.

Each extra invoice is a review that nobody needed. If people are drowning in approvals, improve the reading before you remove the person.

## Should the agent choose its own steps?

It should only if the task needs that freedom. Checking an invoice doesn’t, so I used eight fixed steps with a limit on retries. An agent that chose its own tools would have added delay, cost and more openings for hidden instructions, with no better checks.

Text inside a document is never an instruction. Phrases such as “approve immediately” are flagged, and the invoice is recommended for rejection.

## What can’t these projects tell you?

Both are local demonstrations with synthetic or public data. Neither has run in a business. Where mistakes carry legal or financial consequences, your own policies decide who approves what.

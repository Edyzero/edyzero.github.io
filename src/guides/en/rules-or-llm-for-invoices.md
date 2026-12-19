---
title: Should you read invoices with rules or a language model?
description: Rules won on familiar layouts and a local Llama 3.2 won on a new one. Results from 100 synthetic invoices, and when each method fits.
short: Use rules for layouts you know and a model for the ones you don’t.
answer: Use rules for layouts you know, and call a language model when the layout is new. On 100 synthetic invoices, my rules scored 94.0% F1 and typically took 16 milliseconds. A local Llama 3.2 scored 88.9% and took 1.2 seconds. On the 24 invoices with a layout neither had seen, the model led, 89.9% to 84.5%.
order: 1
project: invoice
published: 2026-12-19
---

## What did I measure?

Both methods read the same 100 invoices, and I compared every field with the known answer. The rules look for labels and patterns in the text. The model is Llama 3.2, running locally and reading the same text.

<div class="numbers">

| Measure | Rules | Llama 3.2 |
|---|---|---|
| F1 score, all 100 invoices | 94.0% | 88.9% |
| F1 score, 24 with a new layout | 84.5% | 89.9% |
| Amounts read correctly, new layout | 67.6% | 83.8% |
| Typical time per invoice | 16 ms | 1,213 ms |

</div>

## Why did the rules fail on a new layout?

Rules find a value by its label. The new layout called the total “Balance Payable”, a phrase my rules didn’t know, so they returned no total. On some pages they also took a line of small print for the vendor’s name.

The model hadn’t seen those labels either. It coped better with unfamiliar wording.

## Where did the model fail?

Mostly by leaving fields empty. On one invoice with a sidebar it returned no dates, subtotal, tax or total. On another it gave the buyer’s name as the vendor. Poor scans hurt it more as well: on the 10 degraded images it scored 83.1%, and the rules scored 94.4%.

## Which one should you choose?

| Method | Fits when | Watch for |
|---|---|---|
| Rules | You know the layouts, and volume or speed matters | A new label can hide a value |
| Language model | Layouts vary and you can’t predict them | Empty fields, longer waits |
| Rules first, then the model | Most layouts are known and some are new | Check that the model assigns each amount to the right field |
| Model that reads the image | The layout carries meaning that plain text loses | I haven’t tested one. Check where the documents are sent |

## What should stay out of the model’s hands?

The decision. With both methods, ordinary code checks the arithmetic, the purchase order and duplicates, and a person approves. When the fields were read correctly, those checks caught every planted error and raised no false alarms.

Reading errors still matter. With each method, one problem invoice out of 100 was recommended for approval.

## What can’t this test tell you?

The invoices are synthetic, which makes them cleaner than real ones. I compared one model with one set of rules. After I improved the rules, their F1 score on the 75 digital PDFs rose from 93.9% to 96.1%. In a [follow-up on all 100 cases](https://github.com/Edyzero/invoice-intelligence-ai/blob/main/docs/model-evaluation.md#6-local-fallback), asking the model for missing amounts helped, but the system still missed an invoice with no number.

Before you choose, set aside some of your own documents, including a layout nobody has looked at, and run both.

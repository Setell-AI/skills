# Example: the quote step 1 makes from sample-rfq.txt

The user answered the numbers question with: labor $95/hour, 25% markup on materials and outside work. The RFQ already gave the tax (none, resale certificate) and the terms (Net 30).

---

# Quote Q-20261127-01

**For:** Dana Ruiz, Example Pump Co., dana@example.com
**Job:** Mounting bracket BRK-114 rev B, qty 50
**Ship to:** Example Pump Co., Dock 2
**Date:** 2026-11-27 · **Valid until:** 2026-12-27

| #   | Description                                                         | Qty | Unit | Unit price | Total    |
| --- | ------------------------------------------------------------------- | --- | ---- | ---------- | -------- |
| 1   | Programming and setup                                               | 2.5 | hr   | 95.00      | 237.50   |
| 2   | Machining, 50 pcs at 0.3 hr each (estimate)                         | 15  | hr   | 95.00      | 1,425.00 |
| 3   | 6061-T6 aluminum, 0.25" plate, cost 180.00 (estimate) + 25%         | 1   | lot  | 225.00     | 225.00   |
| 4   | Clear anodize Type II, outside vendor, cost 160.00 (estimate) + 25% | 1   | lot  | 200.00     | 200.00   |
| 5   | Deburr, break edges and inspection                                  | 3   | hr   | 95.00      | 285.00   |

|                                        |                               |
| -------------------------------------- | ----------------------------- |
| Subtotal                               | 2,372.50                      |
| Tax (none, resale certificate on file) | 0.00                          |
| **Total**                              | **2,372.50** (47.45 per part) |

**Payment terms:** Net 30
**Lead time:** 3 weeks from order, delivered to Dock 2

**Assumptions**

- Cycle time of 0.3 hr per part is an estimate from the size and hole count. Check it against the drawing.
- Material and anodize costs are estimates. Replace them with your supplier quotes.

**Questions for the customer**

- Is there a tolerance on the slot width that needs inspection on every part, or is a first-article check enough?

---

Quote drafted. Want me to draft a follow-up for 7 days from now, in case they go quiet? And when they say yes, I can turn this into the invoice.

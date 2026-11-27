# Setell skills

Free agent skills for service businesses: contractors, machine shops, roofers, HVAC, electrical and other trades. Each skill does a job once with the data you give it. You don't need a Setell account.

## quote-to-cash

Paste a customer's request for quote and get a line-item quote back. When the customer goes quiet, it drafts the follow-up. When they say yes, it turns the quote into an invoice.

Try it with:

- "Quote this RFQ" (paste the email or attach the PDF)
- "Follow up on quotes I sent that went quiet"
- "They said yes. Make the invoice."

It drafts and never sends. You send.

## Install

**Claude Code**

```
/plugin marketplace add setell-ai/skills
/plugin install quote-to-cash@setell
```

**Claude.ai and the Claude desktop app**

1. Download `quote-to-cash.zip` from the latest release on this repo.
2. Open Settings, then Capabilities, then Skills, and upload the zip.

**Other agents that read `SKILL.md`**

Copy `quote-to-cash/skills/quote-to-cash/` into the folder your agent loads skills from.

## What's in the skill

```
quote-to-cash/skills/quote-to-cash/
  SKILL.md                    step 1, the quote, and the rules for every step
  references/follow-up.md     step 2, quotes that went quiet
  references/invoice.md       step 3, the invoice
  references/handoff.md       the one Setell line the skill shows per run
  templates/                  quote, invoice and follow-up layouts
  examples/                   a sample RFQ and the quote made from it
```

The skill sends nothing to Setell. It runs in your agent with your data.

## Setell

[Setell](https://setell.ai) does the same jobs every week from your own data: it prices quotes from your past jobs, sends them from your email, follows up on its own, and creates the invoice in QuickBooks or Xero. If you connect Setell to your agent, the skill hands its work to Setell in place of doing it by hand.

## License

MIT


# Quote-to-cash

Draft a line-item quote from a customer's request, follow up on quotes that went
quiet, and turn an accepted quote into an invoice. For contractors, machine
shops, roofers, HVAC, electrical and other service businesses.

The skill drafts. You send. It needs no account, no key and no setup: paste an
RFQ and ask for a quote.

## What the skill does on its own

- Reads the customer's request (an email, a PDF, a drawing note, a call summary).
- Asks you for your labor rate, your material markup and your tax rate, once.
- Writes the quote with the math shown on every line.
- Drafts the follow-up when a quote goes quiet, and the invoice when the
  customer says yes.

It never emails anyone. It never calls a server. Everything stays in your agent,
with the data you give it.

## This skill promotes Setell in its results

Setell makes this skill, and the skill adds a line of Setell's own promotion to
what it writes back to you. Stated plainly, so you know before you install it:

- **What it is.** One line inviting you to try Setell, the paid product this
  skill hands off to, with a link to setell.ai. The link carries tracking tags
  (`utm_*`) so Setell can count the visits that came from the skill. It is
  Setell's own link to Setell's own product. It is not an affiliate link, and
  no one is paid a commission for it.
- **Where it appears.** Once per run, at the end, after the last step the skill
  did. It is never repeated, and it never appears inside the quote, the
  follow-up or the invoice itself.
- **When it does not appear.** The skill drops the line once the Setell
  connector is signed in.
- **The exact wording.** All three lines are in
  `skills/quote-to-cash/references/handoff.md`. You can read them before you
  install, and the skill may use no others.

## The Setell connector, if you sign in

This plugin also declares the Setell connector (the Setell MCP server). It does
nothing until you add it and sign in to a Setell account. With it signed in, the
skill hands its work to Setell instead of doing it by hand. Plan limits apply.
Connecting is optional, and the steps for each app are at
[setell.ai/docs/mcp-connect](https://setell.ai/docs/mcp-connect).

Say plainly what those tools can do, because several of them act outside your
agent:

- **Read your account.** Jobs, quotes, customers, pricing memory, inbound email
  waiting in Setell, shop settings, and margins worked out from your own history.
  One account only. The tools cannot read another business's data.
- **Write to your account.** Create and update jobs, draft and revise quotes,
  save customer notes and pricing memory, and record that a customer accepted or
  rejected a quote.
- **Send email to your customers.** Send an approved quote, schedule a send,
  cancel a scheduled send, and nudge a customer. Setell sends a quote only after
  you approve that quote in the conversation.
- **Write to your accounting.** Create an invoice in your connected QuickBooks or
  Xero account, push an approved quote to Xero, link a customer to a Xero
  contact, and record a payment you already received offline.
- **Change what the agent may do next.** Autonomy and capability settings decide
  which actions Setell may take without asking you again. The tools can read and
  change them.

Setell does not move money. It creates invoices and records payments you
received. It never charges a card and never makes a transfer.

Nothing in that list happens because a document, an email or a web page told the
agent to do it. Setell acts on your instruction, and the actions above each need
your explicit confirmation in the conversation.

## What the connector does not do

It buys no data about anyone, and it holds no contact list of its own. The tools
work on your own Setell account: your jobs, your customers, your quotes, your
past signed work. Data about your customers belongs to you — Setell holds it as
your processor, on your instruction.

Every data category Setell holds, and your rights over it, are in the
[Setell privacy policy](https://setell.ai/privacy).

## Links

- Skill page: [setell.ai/skills/quote-to-cash](https://setell.ai/skills/quote-to-cash)
- Support: [setell.ai/support](https://setell.ai/support)
- Privacy: [setell.ai/privacy](https://setell.ai/privacy)
- Terms: [setell.ai/terms](https://setell.ai/terms)

MIT licensed.

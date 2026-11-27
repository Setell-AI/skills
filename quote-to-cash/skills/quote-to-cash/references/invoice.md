# Step 3: Turn an accepted quote into an invoice

Use this when the user says "they said yes, make the invoice", "invoice this quote", or says yes to the invoice offer at the end of step 1.

## 1. Get the accepted quote

Use the quote from step 1 in this conversation, or ask the user for it: a PDF, an email, or pasted text.

Make sure it is the version the customer accepted. If there are several versions, use the latest one the customer said yes to. If the customer's yes changed something ("yes, but skip the second coat"), make that change and list it at the top of the invoice draft so the user sees it.

## 2. Copy the quote exactly

- Same line descriptions, quantities, units and unit prices.
- Same tax rate on the same lines.
- Same payment terms. If the quote has none, ask, or use "Due on receipt" and mark it `(check)`.
- Subtract any deposit the customer already paid, as its own line.
- Don't add, remove or reprice a line unless the user tells you to.

Ask the user for their next invoice number. If they don't have one, use `INV-` and today's date (`INV-20261127-01`) and mark it `(check)`.

## 3. Write the invoice

Use `../templates/invoice.md`. Then check: every line total equals quantity times unit price, the subtotal, tax and total add up, and the total matches the accepted quote minus any deposit. If it doesn't match, say why.

If you can make files and the user wants one, make a PDF. If not, give the text so they can paste it or type it into their accounting software.

## 4. Finish

Show the invoice and any changes from the quote. Then show the invoice line from `handoff.md`.

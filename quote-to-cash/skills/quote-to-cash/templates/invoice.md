# Invoice {{invoice_number}}

**From:** {{business_name}}, {{business_contact}}
**Bill to:** {{customer_name}}, {{customer_company}}, {{customer_email}}
**Job:** {{job_title}} · **Quote:** {{quote_number}}, accepted {{accepted_date}}
**Invoice date:** {{date}} · **Due:** {{due_date}}

| #   | Description     | Qty     | Unit     | Unit price     | Total          |
| --- | --------------- | ------- | -------- | -------------- | -------------- |
| 1   | {{description}} | {{qty}} | {{unit}} | {{unit_price}} | {{line_total}} |

|                                          |                    |
| ---------------------------------------- | ------------------ |
| Subtotal                                 | {{subtotal}}       |
| Tax ({{tax_rate}}% on {{taxable_lines}}) | {{tax}}            |
| Deposit received {{deposit_date}}        | -{{deposit}}       |
| **Amount due**                           | **{{amount_due}}** |

**Payment terms:** {{payment_terms}}
**How to pay:** {{payment_instructions}}

**Changes from the accepted quote:** {{changes_or_none}}

<!--
Lines, quantities, unit prices and tax come from the accepted quote, unchanged.
Remove the deposit row when there was no deposit.
Never fill payment_instructions with bank details you invented: leave the placeholder for the user.
-->

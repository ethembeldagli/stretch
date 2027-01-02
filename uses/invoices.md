# Invoices

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For bills, quotes and payment records people send to customers.

- **Start with** what needs to be sent or paid, in words. Some invoices are overdue is enough for the top line.
- **Layout**: on wide screens, the invoice fills a page with its settings beside it. On a phone, preview first, then edit.
- **Parts**: fields for the customer and for each line, a table for line items, a stepper for quantity, a select for tax or currency, and a segmented control for draft, sent and paid.
- **Controls**: keys add a line, move between fields and send. Sending always asks first.
- **Watch out**: totals must add up the same way on screen and in the PDF. Money shows in the right currency with the right decimal places. A sent invoice cannot be taken back, so say that before it goes. Card details never go in a field you build.

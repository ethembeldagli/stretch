# Banking

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For checking balances, reading statements and making payments.

- **Start with** the accounts and their balances, each with the name the bank gave it and the last four digits in small text.
- **Layout**: accounts as rows, and a transaction list below. **Wide**: accounts on the left and the selected account's history on the right. **Phone**: one account at a time, with back.
- **Parts**: rows for transactions, a dialog for a payment that must be confirmed, a big action for "Review payment", and a toast for a sent payment.
- **Numbers**: fixed-width digits, the currency beside each amount, and the date on every line.
- **Controls**: Tab moves through accounts, and Enter opens one.
- **Watch out**: a payment shows the payee, amount, fee and date before the final confirm, and it never runs without the person's own tap. Sign-in belongs to the bank's own page, never to a field in this design. Log out after a period away, and never keep full numbers on screen.

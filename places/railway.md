# Railway

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: passengers at stations and on phones, ticket machine users, platform staff and staff with handheld devices.
- **Main screens**: the timetable, the ticket machine and the platform display.
- **Platform display**: large type, high contrast and no motion. Dim it at night and move its text a little so nothing burns in.
- **Ticket machine**: one question per screen, buttons of at least 72 px, and a clear start again. Warn before the screen resets.
- **Delays**: show a delay in words at the top of the board, with the new time beside the old one.
- **Staff handheld**: large targets and a single clear main action for each job.
- **Never go wrong**: a wrong platform shown, a delay not shown, or a ticket charged wrongly. Ask me to confirm the fare and the journey before payment.
- **Offline**: keep the last timetable on screen when the network is lost, and say that it may be old.

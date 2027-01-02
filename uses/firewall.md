# Firewall

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a list of rules as rows. Each row has the app name on the left and a switch for allow or block on the right.
- **Status**: one line at the top says whether the firewall is on. Use the words "On" or "Off", with the accent only on the main switch.
- **Changing rules**: a switch takes effect at once, so show a short toast to confirm what changed.
- **Blocks**: blocking a service that the system needs can break things. Ask before blocking anything that was set by the system.
- **Log**: a table for recent blocked connections, with the time and the app in columns. It scrolls on its own.
- **Watch out**: turning the firewall off is a security change. Ask me to confirm it, and say what it exposes, before it happens.
- **Wide and narrow**: on a wide screen, the rules and the log sit side by side. On a phone, they are two screens.

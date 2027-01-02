# Redesign without breaking

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when an app that works needs a new look, and people must not lose anything they use.
- **Inventory**: list every screen, button and state, such as empty, loading and error, before you change anything.
- **Keep**: features, text, links, data, saved files and the names other code depends on stay exactly as they are.
- **Order**: change the shared colours, type and spacing first, then the shared parts, then each screen.
- **Compare**: keep the old and new screens side by side, and check each button does the same thing.
- **Ask**: ask me before you remove or rename anything people use.
- **Clean up**: remove the old styles you replaced, so two designs never mix.
- **Check it**: run the app and try every screen and button. Tell me what changed and what you could not check.
- **Watch out**: a redesign that hides a feature people rely on is a breaking change. Check each path before you ship.

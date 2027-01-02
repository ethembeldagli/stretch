# Several apps, one look

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when one team makes several apps that must look alike, such as a phone app, a desktop app and a website.
- **Shared tokens**: keep colours, type, spacing and corners in one shared file, and use it in every app.
- **Parts**: share the same parts where the platform allows, and match each one to its name in Stretch.
- **Platform controls**: each app keeps its platform's own controls underneath, with Stretch colours and corners on top.
- **Differences**: write down where an app must differ, such as a phone's bottom bar, and keep the rest the same.
- **Motion**: use the same spring and the same reduced-motion behaviour in every app.
- **Changes**: when a token changes, change it once and check every app.
- **Check it**: put the apps side by side and check the accent, type and corners match.
- **Watch out**: a small difference, such as one corner size, becomes a bug report later. Keep one source of truth.

# Mixing old and new

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when part of the app is redesigned and part still has the old look, and both must live side by side for a while.
- **Scope**: keep the new look inside its own container or route, so the old screens are not touched.
- **Tokens**: use the Stretch colours and type in the new part only. Don't change old styles to match.
- **Boundaries**: where new meets old, such as a header or a dialog, make it look intended, not torn.
- **Shared logic**: move shared logic out of the old screens first, so both read the same data.
- **Moving on**: move one screen at a time, and remove the old one only when the new one works.
- **Check it**: open each old and new screen, and look for two styles mixed on one page.
- **Watch out**: old styles can reach into the new part by accident. Scope the new CSS to where it belongs.

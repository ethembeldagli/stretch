# Chinese, Japanese and Korean

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app is written in Chinese, Japanese or Korean.
- **Font**: Google Sans Flex does not cover these scripts, so use the system font for them. Ask me which one to load.
- **Line breaks**: let text break between characters, not only at spaces, and stop punctuation from starting a line.
- **Size**: these scripts can look smaller at the same size. Check the Body size with real text.
- **Line height**: use a line height at least as large as Body's, so stacked characters don't touch.
- **Line width**: a line holds fewer words, so the 38rem limit gives shorter lines. That is fine.
- **Direction**: use horizontal text unless I ask for vertical text.
- **Check it**: read each screen with a native speaker, at 320 px and at 200% text size.
- **Watch out**: machine translation can read oddly or break a button. Ask a native speaker before release.

# Other alphabets

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app uses Cyrillic, Greek, Devanagari, Thai, Arabic or another script that Google Sans Flex may not cover.
- **Font**: check that the script is covered. If it is not, use the system font for that script.
- **Line height**: scripts with marks above or below letters need more line height, so the marks don't touch the line above.
- **Width**: letters can be wider or narrower, so check that buttons still fit their labels.
- **Sorting**: search and sorting must follow the rules of the script, not plain ASCII order.
- **Input**: make sure the keyboard offers the right script for each field.
- **Direction**: scripts such as Arabic run right to left. See the right-to-left guide.
- **Check it**: read each screen in each script at 320 px, and check the marks and spacing.
- **Watch out**: a font that lacks a script shows empty boxes. Test every language before release.

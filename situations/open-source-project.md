# Open source project

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app is shared publicly, and other people read, change and run the code.
- **Licence**: keep the licence file with the code. Don't copy code or fonts whose licence you have not checked.
- **Files**: keep stretch.css and stretch.js in one folder, so contributors find them.
- **Readme**: say how to run the app, how to change the accent colour, and where the design rules are.
- **Contributors**: ask them to keep the colour roles, the type table and the motion rules unchanged unless they discuss it first.
- **Accessibility**: each change must pass keyboard use, contrast and reduced motion before it is merged.
- **Dependencies**: add no package unless it is needed, and say why in the pull request.
- **Check it**: run the app from a clean copy, following only the readme, and note where it fails.
- **Watch out**: a public app can collect data from many users. Keep the privacy rules in the readme.

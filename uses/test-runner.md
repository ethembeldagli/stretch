# Test runner

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a summary at the top with the counts for passed, failed and skipped. Below it, a list of tests as rows.
- **Status**: failed tests come first. Use words with the colour: "Failed", "Passed" and "Skipped".
- **Details**: a row opens the error and the line where it failed. Show the expected and actual values side by side.
- **Running**: a big action runs all tests, and a small button reruns only the failed ones. Show progress as a slim accent bar.
- **Output**: the full log is in a scrolling area that can be searched. Never hide output to make the list look cleaner.
- **Watch out**: a test that writes to real data or sends real messages can cause harm. Ask before a run that touches outside services.
- **Large suites**: draw only the rows on screen, so the list stays smooth with many tests.

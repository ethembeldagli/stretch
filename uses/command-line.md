# A command line tool

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For a tool run in a terminal, with text in and text out, and no window.

- **Replace motion**: there is no animation. Progress is one line that changes in place, and a final line says what finished.
- **Replace the accent**: no colour is needed for meaning. Use plain words such as "Error:" and "Done.".
- **Layout**: short lines that fit 80 columns. The main answer comes first.
- **Controls**: every option has a long and a short name. The flag --help prints them. Ctrl+C stops at once and cleans up.
- **Output**: plain text for people, and a flag for JSON. Never print a secret or a token.
- **Watch out**: input must still work when piped in. Errors go to the error stream and say what to do next.

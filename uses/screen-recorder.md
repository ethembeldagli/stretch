# Screen recorder

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: a preview of the area with a thin toolbar. The record button is the one big action on the screen.
- **Recording**: a visible indicator in the accent colour and the words "Recording" stay on screen the whole time. A timer uses fixed-width digits.
- **Area**: a segmented control picks the full screen, a window or a chosen part. Show the area with a light outline.
- **Sound**: switches for the microphone and the system sound. Each one says what it will record.
- **Stopping**: a big Stop button sits in the same place every time. It is always visible while recording.
- **Watch out**: recording other people needs their consent. Remind me of this before the first recording, and never start one in secret.
- **Keyboard**: a key press starts and stops, and the focus is never stuck inside the preview.

# Rhythm game

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Layout**: the lanes fill the screen height. The score and combo sit to one side, outside the lanes.
- **Timing**: notes move along a fixed line. Nothing else in the interface moves with the beat.
- **Input**: each lane shows its key or button with a label. Touch lanes are at least 44 px.
- **Settings**: a Slider for audio offset and another for note speed. Offer a calibration screen before the first song.
- **Feedback**: a hit shows a short word, such as Good or Miss, and never colour alone.
- **Reduced motion**: lower the flashing and the background movement, and keep the notes easy to read.
- **Watch out**: flashing at the beat can harm people with photosensitive epilepsy. Offer a setting that reduces it, and keep each flash short.

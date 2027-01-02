# Tuner and metronome

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: the needle or beat in the centre and the controls in a row below. On a wide screen, settings sit beside it.
- **Parts**: a slider for the tempo, with the number in fixed-width digits. A segmented control picks the beat.
- **Beat**: each beat shows as a small moving highlight, never a flashing screen. The needle uses the spring.
- **Pitch**: the note name must read at a glance, and the offset is shown in words, such as "2 cents sharp".
- **Sound**: quiet by default. Ask me before you set a loud start.
- **Timing**: the beat must stay steady on a slow phone. Keep audio off the interface thread and redraw only the beat, not the whole screen.
- **Instrument**: ask me which instrument I play and which reference pitch I use.

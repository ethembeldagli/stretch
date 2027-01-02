# A music maker

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For making beats, tracks and melodies with a grid, a keyboard or a timeline of sound.

- **Start with** the play control and the grid, with the tempo visible.
- **Layout**: the grid fills the window, with instruments on one side. On a phone, one track at a time.
- **Parts**: a slider for volume, a stepper for tempo, a switch for mute and solo on each track.
- **Motion**: the playhead follows the audio's own clock. Nothing on the grid animates while it plays.
- **Controls**: Space plays, the keyboard plays notes, and arrows move through the grid.
- **Watch out**: audio must never stop or crackle because the screen is busy. Offer a volume limit, and never use flashing light as a cue.

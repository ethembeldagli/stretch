# A video editor

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For cutting, arranging and adding effects to clips on a timeline.

- **Start with** the preview and the timeline, both visible at once.
- **Layout**: the preview at the top, the timeline across the bottom, and the chosen clip's details on one side. On a phone, the tools sit at the bottom.
- **Parts**: a slider for volume, a stepper for exact times, tabs for open projects.
- **Motion**: the timeline does not animate while someone drags. Only panels use the spring.
- **Controls**: Space plays and pauses, arrows step a frame, and shortcuts are shown next to their tools.
- **Watch out**: the preview and timeline must stay in step. Playback must never stutter. A render shows real progress only.

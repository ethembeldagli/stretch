# Habit tracker

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For building a habit, marking each day and seeing how it goes over time.

- **Start with** today's habits, each with a tick and its name in words.
- **Layout**: habits as rows, and a week or month grid under each one. **Wide**: the habits beside a longer history. **Phone**: one habit at a time, with the grid under it.
- **Parts**: rows for habits, a switch for "done today", a segmented control for week or month, and a stepper for a number a day.
- **Motion**: a tick fills with the accent once, with a fade. Nothing bounces or cheers.
- **Controls**: arrow keys move across the days, Space marks the chosen day, and Enter opens a habit.
- **Watch out**: missing a day is normal, so show the count of days kept, not a broken streak in red. Do not send reminders that shame. Let the person pick the time of any reminder, and allow it to be off.

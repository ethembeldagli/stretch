# Sports scores

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For following live games, results and tables.

- **Start with** the games happening now, with the score in large numbers and the teams' names in words.
- **Layout**: games as a list grouped by day. **Wide**: the list beside the game details. **Phone**: one game at a time, with a list of games above it.
- **Parts**: rows for games with the score, a segmented control for live, today or results, a table for league tables, and a switch to follow a team.
- **Numbers**: fixed-width digits for scores and positions, so they do not jump when they change.
- **Motion**: a score that steps slides out in the direction of the change while the new one slides in.
- **Watch out**: show the time of the last update, and say when the game is live in words, not only with a colour. Do not send alerts for every small event. Keep the score readable at a distance on a TV.

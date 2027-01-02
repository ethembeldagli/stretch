# Colours
Use these roles and never a raw colour in a component.

| Role | Dark | Light | Use |
|---|---|---|---|
| bg | #111214 | #f3f4f6 | The page |
| raise | #1b1d20 | #ffffff | Cards, normal buttons, the highlighted row (a button inside that row moves to raise-hi) |
| raise-hi | #25282c | #e9ebef | Hover on raise, buttons on a card |
| well | #08090a | #e2e5ea | Anything you put a value into: fields, tracks, segmented controls |
| line | #33373d | #cdd2d9 | The chosen tab (tabs change the page), a chosen part that repeats in every row, hover on raise-hi, quiet dividers |
| edge | #6f757f | #7b818b | Outline of fields and switches |
| text | #f5f6f7 | #111214 | Text |
| soft | #9a9fa8 | #5a606a | Secondary text |
| accent | #3d6fff | #2f62f5 | The one big action, slider fill, progress |
| accent-hi | #5583ff | #2453dc | Hover on the big action only, where the label is large |
| accent-small | #3566f6 | #2f62f5 | Accent behind normal size text: buttons, the chosen part of a segmented control (it sets a value), switch |
| accent-text | #7c9dff | #2453dc | Links, outline of a focused field |
| on-accent | #ffffff | #ffffff | Text on accent |
| bad | #ff6b5e | #c0281c | Errors and destructive actions, always with words |

- Support dark and light and follow the system setting, unless I ask for one.
- If my brand has a colour, replace the accent group only. Keep text on accent-small and accent-text at 4.5:1 or better, and text on accent at 3:1 or better.
- Hover on accent-small: the same colour with 12% black mixed in.
- One accent per screen. Charts may use tints of it, plus soft and line: bars have 8 px corners at the top, the value above and the label below. Lying down, for narrow screens, the corners are at the end.
- When the same control repeats in every row, its chosen part is line with text on it, not accent. A list full of blue has no main thing.

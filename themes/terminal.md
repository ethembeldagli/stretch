# Terminals

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Kitty, Ghostty, Alacritty, WezTerm, Windows Terminal and Konsole: colours and font. Programs that set their own colours keep them. The 16 ANSI colours need quiet tints at least 4.5:1 on bg. Black and white slots used only as backgrounds are the exception. Bright black is often comment text, so use soft. Red is bad. Keep the accent for cursor and selection.

## Colours
| Role | Name here |
|---|---|
| bg | background |
| raise | color 0 in dark |
| well | panel or tab bar background, if any |
| line | split border |
| text | foreground, color 7 in dark |
| soft | color 8 (bright black) |
| accent | cursor |
| accent-small | selection background |
| bad | color 1 |

## Where it goes
- Kitty: `~/.config/kitty/kitty.conf`, keys `background`, `foreground`, `cursor`, `selection_background`, `color0` to `color15`.
- Ghostty: theme files in `~/.config/ghostty/themes`, then `theme = light:NAME,dark:NAME`. Keys `palette = 0=#hex`, `cursor-color`, `selection-background`.
- Alacritty: `alacritty.toml`, tables `[colors.primary]`, `[colors.cursor]`, `[colors.selection]`, `[colors.normal]`, `[colors.bright]`.
- WezTerm: `color_schemes` in `.wezterm.lua`.
- Windows Terminal: a `schemes` entry in `settings.json`, chosen with `colorScheme`.
- Konsole: a `.colorscheme` file in `~/.local/share/konsole`. Set the cursor colour in the profile.

Selected text is `on-accent` on accent-small. In light, use text for color 0.

## Width, spring and pill
Terminals have no width axis or pill. Keep my monospace font. Turn on no cursor trails unless I ask.

## Check
Print all 16 colours, select text, and run a diff. Check both themes.

## Undo
Restore the saved config file.

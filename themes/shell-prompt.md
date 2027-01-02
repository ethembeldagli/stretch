# Shell prompt and tmux

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
fish, zsh, Starship and tmux: colours of the prompt, typed commands and the status bar. The background and font belong to the terminal. Keep the prompt short and quiet. Extra command tints need 4.5:1 on bg.

## Colours
| Role | Name here |
|---|---|
| bg | terminal background |
| raise | tmux `status-style` background |
| well | not used |
| line | tmux `pane-border-style` |
| text | `fish_color_normal`, Starship `text` |
| soft | `fish_color_autosuggestion`, Starship `soft` |
| accent | `pane-active-border-style` |
| accent-small | `fish_color_selection` background, tmux `mode-style` |
| bad | `fish_color_error`, Starship `bad` |

## Where it goes
- fish: a `stretch.theme` file in `~/.config/fish/themes` with `[light]` and `[dark]` sections, loaded with `fish_config theme choose stretch`.
- zsh: `PROMPT` with `%F{#hex}` in `~/.zshrc`. Syntax highlighting needs a plugin, so ask first.
- Starship: `palette` and `[palettes.NAME]` in `~/.config/starship.toml`.
- tmux: style options in `~/.tmux.conf`. The current tab is `window-status-current-style`: text on line.

Starship and zsh don't follow the system theme by themselves. Ask me which mode I use.

## Width, spring and pill
Only the highlight remains: the current tmux window gets the line colour. Nothing else moves.

## Check
Make a command fail, type a long one, and open two tmux panes.

## Undo
Restore the saved files and start a new shell. For tmux, restart the server only after asking me.

# Neovim, Vim and Emacs

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Colours of text, interface and syntax. Fonts come from the terminal or GUI, not the theme. Syntax needs more colours than one accent. Use quiet tints, each at least 4.5:1 on bg. Comments use soft. Keep the accent for the cursor and selection.

## Colours
| Role | Name here |
|---|---|
| bg | `Normal` bg, Emacs `default` |
| raise | `NormalFloat`, `CursorLine`, Emacs `hl-line` |
| well | `Pmenu`, `StatusLineNC`, Emacs `mode-line-inactive` |
| line | `WinSeparator`, Emacs `vertical-border` |
| text | `Normal` fg, Emacs `default` |
| soft | `Comment`, Emacs `shadow`, `font-lock-comment-face` |
| accent | `Cursor`, Emacs `cursor` |
| accent-small | `Visual`, `PmenuSel`, Emacs `region` |
| bad | `ErrorMsg`, `DiagnosticError`, Emacs `error` |

## Where it goes
Neovim: `~/.config/nvim/colors/stretch.lua` using `vim.api.nvim_set_hl`, then `colorscheme stretch`. Vim: `~/.vim/colors/stretch.vim` with `hi` lines. Both: turn on `termguicolors` and branch on `background`. In a terminal the cursor colour may come from the terminal. Emacs: `stretch-theme.el` with `deftheme`, in a folder on `custom-theme-load-path`, one theme for dark and one for light. Selected text is `on-accent` on accent-small.

## Width, spring and pill
None of them apply. Add no animation plugins.

## Check
Open a code file and a help page. Use `:Inspect` (Neovim) to name any unstyled group.

## Undo
Neovim and Vim: switch to your old `colorscheme` line. Emacs: `M-x disable-theme`, then load the old one. Delete the new files.

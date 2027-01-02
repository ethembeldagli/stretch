# VS Code

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Colours of the editor and the interface, and the editor font. The layout, the interface font, corners and motion are fixed. Syntax needs more colours than one accent. Use quiet tints, each at least 4.5:1 on bg. Comments use soft. Keep the accent for the cursor and selection.

## Colours
| Role | Name here |
|---|---|
| bg | `editor.background` |
| raise | `sideBar.background`, `editorWidget.background` |
| well | `input.background` |
| line | `panel.border` |
| text | `foreground`, `editor.foreground` |
| soft | `descriptionForeground` |
| accent | `editorCursor.foreground` |
| accent-small | `button.background`, `editor.selectionBackground` |
| bad | `errorForeground`, `editorError.foreground` |

## Where it goes
Open my user `settings.json` with the "Preferences: Open User Settings (JSON)" command. Put colours in `workbench.colorCustomizations` and syntax in `editor.tokenColorCustomizations`. Scope each block to a theme name, such as `"[Default Dark Modern]"`, so dark and light differ. To follow the system, set `window.autoDetectColorScheme`, `workbench.preferredDarkColorTheme` and `workbench.preferredLightColorTheme`. Set `button.foreground` to `on-accent`. If selected code is hard to read, use a see-through accent-small for the selection.

## Width, spring and pill
You can't do them here. Do not add CSS injection. Offer Google Sans Flex only if I want a proportional editor font; keep my code font.

## Check
Open a code file, a search box, an error and the terminal, in both themes. Use "Developer: Inspect Editor Tokens and Scopes" to check syntax colours.

## Undo
Put back the saved `settings.json`.

# Chromium browsers and Vivaldi

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
A Chromium theme colours the frame, tabs, toolbar, address bar and new tab page. It can't set fonts, corners, motion, selection or error colours. Websites don't change.

## Colours
| Role | Name here |
|---|---|
| bg | `ntp_background`, `frame` |
| raise | `toolbar` |
| well | `omnibox_background` |
| line | not available |
| text | `tab_text`, `toolbar_text`, `omnibox_text`, `ntp_text` |
| soft | `tab_background_text`, `toolbar_button_icon` |
| accent | not available |
| accent-small | not available |
| bad | not available |

## Where it goes
Chrome: a folder with `manifest.json` containing `manifest_version` 3, `name`, `version` and `theme.colors`. Colours are RGB arrays, so convert the hex exactly. Set `ntp_link` to `accent-text`. One manifest holds one look: make a dark and a light folder. Load it with "Load unpacked" on `chrome://extensions`, and ask me first.

Vivaldi: Settings, Themes, then the editor. Background is bg, Foreground is text, Highlight and Accent take accent and raise; preview to pick which. Set corner rounding high. Theme scheduling can follow the system.

## Width, spring and pill
Neither can do width or spring. Leave them out. Extensions can't restyle the browser's own tabs.

## Check
Open several tabs, type in the address bar and open a private window.

## Undo
Chrome: Settings, Appearance, reset the theme, then remove it. Vivaldi: choose the old theme.

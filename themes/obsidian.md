# Obsidian

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Nearly everything, through CSS variables: colours, fonts, corners and motion. Community plugins keep their own styles at times.

## Colours
| Role | Name here |
|---|---|
| bg | `--background-primary` |
| raise | `--background-secondary` |
| well | `--background-modifier-form-field` |
| line | `--background-modifier-border` |
| text | `--text-normal` |
| soft | `--text-muted` |
| accent | `--color-accent` |
| accent-small | `--interactive-accent` |
| bad | `--text-error` |

## Where it goes
A CSS snippet in my vault: `.obsidian/snippets/stretch.css`. Put values under `.theme-dark` and `.theme-light`. Turn it on in Settings, Appearance, CSS snippets. Set `--text-on-accent` to `on-accent`. Links use `accent-text`. Set fonts in Appearance, or use Google Sans Flex from a local file.

## Width, spring and pill
With the font installed, headings can use `font-stretch` and a wider value on hover for one title at a time. Use the spring on tabs and buttons from PROMPT.md. Skip the sliding pill: the chosen tab gets the line colour. Honour reduced motion.

## Check
Open a note, settings, search and the file list, in both modes and on my phone if I sync.

## Undo
Turn the snippet off, then delete the file.

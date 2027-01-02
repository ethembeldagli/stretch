# Minecraft and game mods

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
A resource pack can change textures, button sprites and fonts. It usually can't change most text colours, layout or motion. A mod can change more. Check each game's and server's rules first. Never mod an online game with anti-cheat, and never give an advantage in play.

## Colours
| Role | Name here |
|---|---|
| bg | menu background texture |
| raise | button sprite |
| well | text field sprite |
| line | sprite border |
| text | font texture or mod colour |
| soft | mod secondary text |
| accent | slider, progress sprite |
| accent-small | highlighted button sprite |
| bad | mod error text |

## Where it goes
Java Edition: a folder in `.minecraft/resourcepacks` with `pack.mcmeta` (the pack format must match my version) and `assets/minecraft/textures/gui/sprites/`. Corners and stretching come from each sprite's `.mcmeta` with `nine_slice` scaling. A `ttf` font provider in `assets/minecraft/font/` can load a static cut of the font. Bedrock uses another format: look it up. For other games, use only the official mod menu's settings. Draw new textures; don't copy others'.

## Width, spring and pill
A resource pack has no spring, pill or width axis. Use a wider static font only if it fits. A UI mod you write may ease its highlight.

## Check
Open menus, inventory and options at several GUI scales.

## Undo
Remove the pack in Resource Packs, or delete the mod.

# Jellyfin and Plex

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
Jellyfin takes custom CSS in Jellyfin Web and apps built on it. Other apps ignore it. Plex has no official custom CSS for Plex Web.

## Colours
| Role | Name here |
|---|---|
| bg | page background |
| raise | cards and dialogs |
| well | `.emby-input`, `.emby-select` background |
| line | borders |
| text | main text |
| soft | secondary text |
| accent | progress bar |
| accent-small | buttons, selection |
| bad | error text |

## Where it goes
Jellyfin: Dashboard, Branding, Custom CSS for everyone, or Settings, Display for one account. Inspect the page to find selectors for your version. Load the font from my server, not a remote site.

Plex: the only way is a user style in my own browser, which changes nothing on the server. Tell me that, and follow [any-website.md](any-website.md).

## Width, spring and pill
CSS can add the spring to buttons. Leave the sliding pill out, and never animate a whole poster grid.

## Check
Open the home screen, a film page, the player, settings and sign-in.

## Undo
Empty the Custom CSS box, or turn the user style off.

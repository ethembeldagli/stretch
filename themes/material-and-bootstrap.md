# Material 3, Bootstrap, Tailwind, shadcn and Ant Design

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

The design is in [PROMPT.md](../PROMPT.md). Before you change anything: find my exact version, back up my current theme or settings, use the official theming method, and ask me before installing any extension, plugin or add-on.

## What it can change
These libraries take the colours and corners as tokens. Their components keep their own structure and motion.

## Colours
| Role | Name here |
|---|---|
| bg | `surface` / `--bs-body-bg` / `--background` / `colorBgLayout` |
| raise | `surfaceContainer` / `--bs-secondary-bg` / `--card` / `colorBgContainer` |
| well | `surfaceContainerLowest` / `--bs-tertiary-bg` / `--muted` |
| line | `outlineVariant` / `--bs-border-color` / `--border` / `colorBorder` |
| text | `onSurface` / `--bs-body-color` / `--foreground` / `colorText` |
| soft | `onSurfaceVariant` / `--bs-secondary-color` / `--muted-foreground` / `colorTextSecondary` |
| accent | progress, slider |
| accent-small | `primary` / `--bs-primary` / `--primary` / `colorPrimary` |
| bad | `error` / `--bs-danger` / `--destructive` / `colorError` |

## Where it goes
Names above are Material / Bootstrap / shadcn / Ant. Tailwind: define `--color-bg` and the rest in `@theme` (version 4), or `theme.extend.colors` (version 3). Bootstrap: use `data-bs-theme` for dark. Buttons have their own variables, so override those too. Ant: set `theme.token` in `ConfigProvider` with the dark algorithm for dark, then check derived colours. shadcn's `--accent` is a hover surface: give it a raised tone, not Stretch accent. Text on primary is `on-accent`.

## Width, spring and pill
Add the spring with the library's motion settings or CSS. Use its segmented control or tabs and slide one highlight. Skip width changes if the font isn't loaded.

## Check
Open every component state in both modes and search the code for leftover hex values.

## Undo
Restore the saved theme file.

# A web browser, or a new look for Firefox

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

A full browser is a very big project. Build the interface around an engine that exists, and never write your own engine.

## Pick the way
| Way | Good for | Cost |
|---|---|---|
| A theme for Firefox with `userChrome.css` | Trying the design for yourself | Small, but Mozilla can change what it relies on |
| Your own browser from Firefox's source | The full design, extensions, Windows, Mac and Linux | Large: hours to build, and every security update must be merged within days |
| A small browser on the system's web view, with Tauri or native code | A simple or special browser | Medium. No Firefox extensions |

Ask me which one, and say what it costs to keep it safe.

## Firefox
- Its interface is HTML and CSS too. The look is mostly in `browser/themes` and the window in `browser/base/content`. Look at the current source, because names change.
- Put the Stretch tokens in one file and point Firefox's own variables at them. Change as few files as you can, and keep the changes as small patches, so updates stay easy.
- Use the styles here, but not `stretch.js`. Firefox's tabs and menus have their own code.
- **Your own name and logo.** "Firefox" and its logo are Mozilla's trademarks, so a changed version can't use them without permission. The code is under the Mozilla Public License 2.0: the files you change stay under it, and their source must be available.
- Keep its security: the address bar's warnings, permission questions, sandbox and updates.

## Design
- The page is the hero. The interface is quiet: `bg` for the frame, `raise` for the open tab and the address field. Accent only for focus and progress.
- The open tab's title gets wider, and one pill slides between tabs. With many tabs they shrink to icons, then scroll. Offer tabs at the side for wide screens.
- The address field is large and in the middle, and shows the site's name clearly. Results are rows.
- Tabs never animate while a page loads. Switching tabs feels instant.
- **Controls**: every shortcut people know stays. F6 moves between the page and the bars. With a controller: shoulder buttons for tabs, the right stick to scroll.
- **Phone**: address and tabs at the bottom.

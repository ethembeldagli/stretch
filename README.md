# Stretch

**Paste one page into your AI, and it stops making websites that look like AI.**

[![Plain apps redesigned with Stretch](site/demo.webp)](https://getstretch.ethembeldagli.dev)

**[Try it](https://getstretch.ethembeldagli.dev)** · **[Copy the prompt](PROMPT.md)** · **[All the guides](GUIDES.md)**

- Works in any AI chat, for websites, phone apps, desktop apps and games, in any language.
- Working code for [55 parts](design/code), in dark and light, on any screen size.
- Springy motion, sound and vibration, and full keyboard and controller support.
- Free and open source. No build step and nothing to install.

It started as the look of a game launcher.

## Use it with AI

Copy all of [PROMPT.md](PROMPT.md) into any AI chat, then say what you want.

To make something new:

> Use the design system above. Build me a recipe app for my phone.

To replace the design of something you already have, in an AI that can open your project:

> Use the design system above. Replace the design of this app and keep everything it does.

The AI first asks two things: whether to keep the language your frontend is in or move to another one, and whether to use [Ponytail](#credit-ponytail-by-dietrich-gebert) to keep the code small. Then it reads the guide for your choice:

| Guide | For |
|---|---|
| [web](languages/web.md) | HTML, CSS and JavaScript, with any server |
| [react](languages/react.md) | React, Vue, Svelte and similar |
| [desktop-web](languages/desktop-web.md) | Tauri, pywebview |
| [swiftui](languages/swiftui.md) | iPhone, iPad, Mac |
| [compose](languages/compose.md) | Android, Kotlin |
| [flutter](languages/flutter.md) | One app for phones and computers |
| [react-native](languages/react-native.md) | Android and iPhone with React |
| [slint](languages/slint.md) | Rust |
| [qt](languages/qt.md) | Python, C++, C |
| [javafx](languages/javafx.md) | Java |
| [blood](languages/blood.md) | Blood, the young language built for AI |

[GUIDES.md](GUIDES.md) has many more, such as Vue, Svelte, Angular, WinUI, GTK and terminal apps. There is also a guide for what you are making: [website](uses/website.md), [dashboard](uses/dashboard.md), [phone app](uses/phone-app.md), [desktop app](uses/desktop-app.md), [watch](uses/watch.md), [TV](uses/tv.md), [game](uses/game.md), [media](uses/media.md), [chat](uses/chat.md), [editor](uses/editor.md), [web browser](uses/browser.md), and [cars and kiosks](uses/kiosk.md). [GUIDES.md](GUIDES.md) lists all of them, also for whole systems such as Android, KDE or Windows. [anything.md](anything.md) covers the rest.

Most guides were written by AI from this design and checked for mistakes, not tried on every device. If one is wrong, open an issue.

In a chat that can't open links, paste `PROMPT.md` and the guide for your language. If it can't open your project either, paste the code or add a screenshot.

The prompt works on its own, without the other files. If the AI can open your project, add `stretch.css`, `stretch.js` and `fonts/` too, so it uses the real parts.

## Credit: Ponytail, by Dietrich Gebert

The "keep the code small" option is **[Ponytail](https://github.com/DietrichGebert/ponytail)**, made by **[Dietrich Gebert](https://github.com/DietrichGebert)** and its contributors. All credit for it goes to them. It makes AI agents write the smallest complete change, without cutting safety or accessibility.

An unchanged copy of its main skill is in [ponytail/](ponytail/README.md), under [their MIT licence](ponytail/LICENSE), so the prompt works offline. The real project has much more, including review and audit commands. **Please [star it](https://github.com/DietrichGebert/ponytail) and install it from there.** It is a separate project that has not endorsed Stretch.

## Add it to your tool

Claude Code, then type `/stretch` and say what you want:

```bash
mkdir -p ~/.claude/skills/stretch && curl -fsSL https://getstretch.ethembeldagli.dev/skills/stretch/SKILL.md -o ~/.claude/skills/stretch/SKILL.md
```

Cursor, in your project, then mention `@stretch`:

```bash
mkdir -p .cursor/rules && curl -fsSL https://getstretch.ethembeldagli.dev/rules/stretch.mdc -o .cursor/rules/stretch.mdc
```

Run the same line again to update. To change the colour, the corners or the bounce first, use [Make it yours](https://getstretch.ethembeldagli.dev/#make).

## Use it in code

Copy `stretch.css`, `stretch.js`, `fonts/` and, if you want them, `controls.js` and `scroll.js` into your project. There is nothing to build.

```html
<link rel="stylesheet" href="stretch.css">
<body class="st">
  <button class="st-btn is-main">Save changes</button>
  <script type="module">
    import { init } from './stretch.js';
    init();
  </script>
</body>
```

`st` on the body turns it on. `init()` adds the sliding pill, the row highlight, the stepper and the slider fill. Call `init(element)` for parts you add later.

| Part | Class |
|---|---|
| The one big action | `st-hero` with a `<span>` and an icon |
| Button | `st-btn`, plus `is-main`, `is-quiet`, `is-bad` or `is-icon` |
| Card | `st-card`, plus `is-press` if it can be pressed |
| Tabs | `st-tabs`, chosen one has `aria-current` or `aria-selected="true"` |
| A few choices | `st-seg` with radio inputs |
| Choices in order | `st-step` with `data-options="Low\|Medium\|High"` and `data-value` |
| Range, on or off | `st-slider`, `st-switch` on normal inputs |
| Field | `st-field` on the label |
| List | `st-rows` around `st-row`, plus `is-wrap` if the control may go below |
| Your own layout | `st-flow` on a grid or flex box, so its children glide when the shape changes |
| Messages | `st-dialog`, `st-progress`, `toast('Saved')` |
| Type | `st-display`, `st-heading`, `st-title`, `st-soft`, `st-small`, `st-num` |

The website at [getstretch.ethembeldagli.dev](https://getstretch.ethembeldagli.dev) has a playground with all of them. To open it on your computer, run `python3 -m http.server` in this folder and go to `http://localhost:8000`.

## Bigger parts

`more.css` and `more.js` have a table, a date picker, a menu and a sidebar. Load them after the others and call `more()`.

| Part | How |
|---|---|
| Table | `<table class="st-table">`. Headings with `data-sort="text"` or `"number"` sort. On a narrow screen each row becomes a block |
| Date | `<label class="st-field">Day<input type="date" data-date></label>`, with `min` and `max` if you need them |
| Menu | `<button data-menu="file">` and `<div class="st-menu" id="file" popover>` with buttons in it |
| Sidebar | `<div class="st-shell"><div><nav class="st-side">links</nav><main></main></div></div>`. On a phone it becomes a bar at the bottom. `<button data-side>` hides it |
| Two buttons together | `st-pair` around them |


### Sound
`sound.js` adds soft sounds to everything above, with vibration on phones and rumble on controllers. No audio files. It is on by default: `init()` starts it. Give people a switch to turn it off, and put `data-sound="off"` on `<html>` if you don't want it at all.
```js
import { sounds, play } from './sound.js';
mySwitch.checked = sounds();                 // what the person chose last time, or on
mySwitch.onchange = () => sounds(mySwitch.checked);
play('done');                                // when something worked
```

## Any shape

Everything adapts from a 320 px phone, and even a watch, to an ultrawide or a TV. When the window changes size or ratio, parts glide to their new place instead of jumping. Rows and dialog buttons do this on their own; add `st-flow` to your own layouts. It switches off when someone asks their system for less motion.

## Keyboard and controller

```js
import { controls } from './controls.js';
controls({ page: true });
```

Arrow keys and a controller then move across the whole screen, change values, press and go back. Leave out `page: true` on pages people read, so the arrow keys still scroll there. [controls.md](controls.md) has all keys and buttons, and how to do it in other languages.

## Example

[example/](example) has one small app twice: plain in `before.html`, and redesigned with the prompt in `after.html`. Both load the same `bills.js`. [Compare them on the website](https://getstretch.ethembeldagli.dev/#example).

## Scrolling

```js
import { scroll } from './scroll.js';
scroll();
```

Put `data-scroll="parts"` on a box whose children should spring in, `data-scroll="words"` on a heading, and `data-scroll="lines"` with the class `st-lines` on a few big lines. It never changes the scrolling itself.

## Weak devices

Stretch is small: under 10 KB of code when compressed, and a 104 KB font. When frames come too slowly, or the device has very little memory, it switches itself to a light version that looks the same with less movement. Force it with `data-motion="light"` on `<html>`, or turn the switching off with `data-motion="full"`.

## Change it

The design lives in one place, [design/](design/README.md). Every guide links there, so a new colour or animation only needs changing once. Then run `python3 tools/build.py`, which writes `PROMPT.md` and `GUIDES.md` again. Exact code for every part is in [design/code/](design/code/).

- **Theme**: follows the system. Force one with `data-theme="dark"` or `data-theme="light"` on `<html>`.
- **Accent**: `accent('#0f9d6b', 'dark')` from `stretch.js` works out the matching shades and keeps the text readable. Call it again with `'light'` when the theme changes.
- **Everything else**: the variables at the top of `stretch.css`.

## Good to know

- It needs a browser from 2024 or later for the full effect.
- The included font covers Latin languages, including Turkish, Polish and Vietnamese. Greek, Cyrillic, Arabic, Chinese and others use the system font.
- Only the web has ready-made parts. For other languages the AI builds them from the prompt and the guide.
- The web files have been run and tested. So have the Qt example and the JavaFX spring. The examples for the other languages follow their official docs but have not been run yet.

## Licence

[MIT](LICENSE). The font is Google Sans Flex, under the [SIL Open Font License](fonts/OFL.txt). Ponytail is by Dietrich Gebert, under [its own MIT licence](ponytail/LICENSE).

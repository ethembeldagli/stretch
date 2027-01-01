# Keyboard, controller, touch, mouse and remote

Everything in Stretch must work with any one of these alone. Read this when you build the controls of an app or page.

## Keyboard
| Key | Does |
|---|---|
| Tab, Shift+Tab | Next and previous part. A group, such as tabs or choices, is one stop |
| Arrows | Move inside tabs, lists and grids, and change sliders, steppers and choices. In apps, also move across the whole screen |
| Enter, Space | Press |
| Escape | Close what is on top, then go back |
| Home, End | First and last |
| Ctrl or Cmd + K | Search or commands, if the app has many |

- The first Tab stop of a page is a "Skip to content" link. Focus never gets lost: after something closes or is deleted, it goes to what opened it or to the next item.
- A dialog keeps focus inside. Typing in a field is never caught by shortcuts.
- Show shortcuts next to the command. Don't take over the browser's or the system's own.

## Controller and remote
| Button | Does |
|---|---|
| D-pad, left stick | Move. Hold to repeat |
| Bottom button (A, Cross) | Press |
| Right button (B, Circle) | Close or go back |
| Shoulder buttons | Previous and next tab |
| Right stick | Scroll |

- Something is always focused, and it is easy to see from three metres away.
- Left and right change a slider, stepper or choice while it is focused. Up and down leave it.
- Show hints for the input in use, and switch them the moment it changes. Offer to swap the accept and back buttons.
- Read the controller only while one is connected and the app is in front.

## Touch and mouse
Nothing exists only on hover, on right click, or as a swipe. At least 44 px to press, 48 on Android. Never take away scrolling or zooming.

## On the web
```js
import { controls, shortcut } from './controls.js';
controls();                 // a page people read: arrows inside parts, a controller everywhere
controls({ page: true });   // an app, a TV or a game: arrows move across the whole screen
shortcut('mod+k', 'Search', openSearch);
addEventListener('st-back', goBack);
```
Hints: `<p class="st-hints is-keys">` shows with a keyboard, `<p class="st-hints is-pad">` with a controller. Skip link: `class="st-btn st-skip"`.

## Elsewhere
| Frontend | Keyboard and focus | Controller |
|---|---|---|
| SwiftUI | `@FocusState`, `.focusable()`, `.keyboardShortcut` | The system moves focus on Apple TV. Elsewhere, the GameController framework |
| Compose | `Modifier.focusable`, `focusGroup`, `onKeyEvent` | Android sends the D-pad and buttons as key events |
| Flutter | `Shortcuts`, `Actions`, `FocusTraversalGroup` | Keys on Android. Elsewhere, a gamepad package |
| React Native | `focusable`, `onFocus` | Key events through a native module. The TV version moves focus itself |
| Tauri | As on the web | The web view may not see controllers on every system. Then read them in Rust with `gilrs` and send the same moves to the page |
| Slint | `FocusScope` | `gilrs` in Rust |
| Qt | `activeFocusOnTab`, `KeyNavigation`, `Shortcut` | SDL |
| JavaFX | Focus traversal, accelerators | SDL or a Java controller library |
| Blood | `v.key`, `v.on_click`, `cmds.focus` | Nothing in the `ui` docs of 0.0.30. Check your version |

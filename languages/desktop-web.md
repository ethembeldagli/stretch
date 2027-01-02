# Stretch in Tauri

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

Also for other light apps that show a web page in the system's own web view: Wails, pywebview, and the web views of Swift, Kotlin, Java, C and C++. Read [PROMPT.md](../PROMPT.md) first, then [web.md](web.md) or [react.md](react.md) for the interface itself.

## Start
- Ship `stretch.css`, `stretch.js` and the font with the app. Load nothing from the internet.
- Keep the work in Rust, Node, Python or whatever the app uses, and the looks in the page. Connect them with a few named commands, such as `load`, `save` and `start`.
- New app: Tauri. It uses the web view the system already has, so the download and the memory use stay small.
- Don't suggest Electron: it ships a whole browser with every app. If a project already uses it, say that moving to Tauri is an option, and keep it only if I choose to.

## Make it feel like an app
- Show the window only once the page and the font are ready, with the window background set to `bg`, so nothing flashes.
- Set a smallest window size of about 480 by 360. Let people resize it freely; the layout follows.
- If you draw your own title bar, keep dragging, double click to maximise, and the system's buttons in the system's place.
- `user-select: none` on controls only. People must be able to copy text, errors above all.
- Remember the window's size and place.
- Tauri uses the system's web view. Test on each system, and expect an older engine on old Linux and macOS versions.

## Keep it safe
Give the page only the commands it needs, check what it sends, and never load outside pages in the same window.

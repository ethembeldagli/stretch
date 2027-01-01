# Speed
Smooth and light is part of the design. Aim for these on a cheap or old phone with little memory, and measure them when you can:
- Motion keeps up with the screen: each frame's work under 8 ms, so 120 Hz screens stay smooth. Something visible happens within 100 ms of a press.
- A web page is usable within 2.5 seconds on a slow phone connection. A native app shows its first screen within 1 second.
- Nothing runs when nothing happens: no timers, no endless animations, no polling where the system can tell you about a change.

How:
- Animate position, scale and opacity. Changing font width is the expensive one: one title and one label at a time, never a whole list.
- Measure everything first, then change it. Never switch between the two in a loop.
- Long lists draw only what is visible. Pictures come in the size they are shown at, and load when needed.
- Keep slow work off the interface thread, and show the screen before all data is there.
- Use what the platform already has before you add a package. Ship only the code and fonts a screen uses.
- Change only the part that changed, not the whole screen.
- Never trade away safety, accessibility or correct results for speed. Don't claim it is fast without a number; say what you measured and on what.

# Clock, alarm and timer

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For the time, alarms, timers and stopwatches.

- **Start with** the time now, large, with the next alarm or timer in words below it.
- **Layout**: tabs for clock, alarm, timer and stopwatch. **Wide**: several timers side by side. **Phone**: one timer per screen.
- **Parts**: a segmented control for the four tabs, rows for each alarm with a switch, a stepper for the minutes and seconds, and a big action to start or stop.
- **Numbers**: fixed-width digits, so the seconds do not shift the layout.
- **Controls**: Space starts and stops, and arrow keys change the time of a timer.
- **Watch out**: an alarm must sound even when the screen is off, and it must stop with a clear action. Keep the timer running when the app is closed. Never make the alarm louder than the person set it. Show a plain word for "Snooze" and "Stop", and do not use flashing as the only signal.

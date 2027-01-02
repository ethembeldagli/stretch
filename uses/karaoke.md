# Karaoke

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
- **Layout**: lyrics large in the centre, with the next line in soft below. The queue sits in rows on the side.
- **Parts**: display type only for the song title, at most once per screen. Lyrics use body size, and the current line uses heading size.
- **Timing**: the current line moves with the spring, and finished lines fade. On a slow device, keep only the fades.
- **Singers**: a row for each singer with a switch for microphone on. Ask me before asking for microphone access.
- **Watch out**: the text must read from across the room. The active line uses the text colour, and the rest uses soft at 4.5:1 or better.
- **Remote**: direction keys or a remote step through songs, and the focused row stays visible.
- **Lyrics**: ask me where the lyrics come from. Use only text I own or have the right to use.

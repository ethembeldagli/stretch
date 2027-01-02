# Translator

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For translating words, sentences and short texts between languages.

- **Start with** two fields side by side, the text to translate and the result, each with its language name above it.
- **Layout**: on a wide screen both fields sit side by side. **Phone**: the fields stack, with the result below the text.
- **Parts**: a field for the text with its label above it, a select for each language, a segmented control for text or voice, a big action to "Translate", and a button to swap the languages.
- **Text**: right-to-left languages set their direction on their own field. Long results wrap and never cut a word.
- **Controls**: Ctrl or Cmd + Enter translates, and a key swaps the languages.
- **Watch out**: show the result as a translation, not as fact. Never send text to a service the person has not agreed to. Keep what was typed when the app is switched away. Offer to copy the result, and say which service did the work.

# Many languages

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.
Use this when the app is shown in many languages, such as five or more.
- **Space**: design each screen for the longest language. Buttons and rows grow with the text.
- **Strings**: keep every word in a language file, not in the code, so translators can change it.
- **Plurals and dates**: use each language's own rules for plurals, dates and numbers. Never add an "s" by hand.
- **Fonts**: check that the font covers each script, and load a fallback for the scripts it doesn't cover.
- **Icons**: avoid text inside icons, since it won't translate.
- **Order**: keep the same order of choices in every language, and don't change the layout by language.
- **Check it**: switch every screen through each language and look for cut text or broken layouts.
- **Watch out**: a translation can change the meaning. Ask me which texts need a native review before release.

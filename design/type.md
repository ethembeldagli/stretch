# Type
Font: Google Sans Flex, variable in width and weight. Fallback: system-ui. Load it from the project's files or from Google Fonts. Where it can't load, use the system font and show emphasis with weight only.

| Style | Size | Weight | Width | Line height | Letter spacing |
|---|---|---|---|---|---|
| Display, once per screen at most | clamp(3rem, min(11vw, 22vh), 9.5rem) | 700 | 106 | 0.9 | -0.035em |
| Heading | clamp(1.75rem, 4vw, 2.25rem) | 680 | 98 | 1.1 | -0.02em |
| Title: rows, cards | 1.375rem | 620 | 100 | 1.25 | -0.012em |
| Body | 1rem | 450 | 100 | 1.5 | 0 |
| Button, label | 1rem | 600 | 100 | 1.25 | 0 |
| Small | 0.875rem | 450 | 100 | 1.5 | 0 |

- Display is for a name or a landing page. A working screen starts with a Heading.
- Sentence case everywhere. Left aligned. Lines of text at most 38rem wide.
- Fixed-width digits only for numbers that line up in a column or change in place.

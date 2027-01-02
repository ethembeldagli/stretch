# Avatar

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Use when**: a person or a company needs a small picture to show who they are, in a list, a comment or a header.
- **Fallback**: when there is no picture, show initials on raise-hi with the text in soft. Never a coloured tile or a decorative icon.
- **Colours**: use only the roles in the table. Do not give each person their own colour.
- **Loading**: show the initials first, then swap in the picture when it is ready, with a short fade.
- **Keyboard and screen reader**: when the avatar is a button, its label is the person's name and the action, such as "Open profile for Sam".
- **Safety**: use only pictures the person gave me or that I have permission to show. Never pull a picture from another site.
- **Common mistake**: a picture that has no alt text, or an avatar that is the only sign of who wrote a message.

Exact code: [design/code/avatar.html](../design/code/avatar.html).

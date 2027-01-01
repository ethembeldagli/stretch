# Any shape, any size
- It must look right at every window size and ratio: watch, tall phone, phone on its side, square, folding phone, tablet, laptop, ultrawide, TV. Lay out from the space that is there, not from device names.
- Tall or narrow: one column. Square: one column with wider parts. Wide: a second column beside the first. Ultrawide: more columns or a centred page up to about 104rem, never long stretched lines or controls.
- Short windows: big type is limited by height too, such as `min(11vw, 22vh)`, and a title may sit beside its text, so the main action stays visible.
- When the size or ratio changes, parts glide to their new place with the spring and a part that gets wider opens up to its new width. Text is never stretched. Slow dragging is followed directly, and a second change halfway continues from where things are. On the web: compare each child's place before and after, then animate the difference away. In native apps use the built-in layout animation.
- Nothing is lost on a change: keep the scroll place, the focus, the open dialog and anything typed.

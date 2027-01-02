# Stretch in Java with JavaFX

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For native Windows, Mac and Linux apps. Kotlin on desktop is better served by [compose.md](compose.md). Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Put the colours in a stylesheet as looked-up colours on `.root`, and switch a second stylesheet for light. `Platform.getPreferences()` knows the system's colour scheme, and in JavaFX 24 or later also whether it asks for less motion.
- JavaFX can't move a font's width. Use the normal font file for text and a fixed wide one for the title, and show emphasis with weight and the row highlight.
- Keep the work out of the controllers, and run slow things in a `Task`.

```css
.root { -st-bg: #111214; -st-raise: #1b1d20; -st-raise-hi: #25282c; -st-text: #f5f6f7; -st-soft: #9a9fa8; -st-accent-small: #3566f6;
  -fx-background-color: -st-bg; -fx-font-family: "Google Sans Flex"; -fx-font-size: 16px; }
.button { -fx-background-color: -st-raise; -fx-text-fill: -st-text; -fx-background-radius: 18px; -fx-padding: 0 22px; -fx-min-height: 52px; }
.button:hover { -fx-background-color: -st-raise-hi; }
.button.main { -fx-background-color: -st-accent-small; -fx-text-fill: white; }
.button:focus-visible { -fx-background-color: -st-text, -st-bg, -st-accent-small; -fx-background-insets: -6px, -3px, 0; -fx-background-radius: 24px, 21px, 18px; }
```

```java
/** The one spring, 500 ms. */
final class Spring extends Interpolator {
    static final Spring STRETCH = new Spring();
    @Override protected double curve(double t) {
        double x = t * 0.9;
        return t >= 1 ? 1 : 1 - Math.exp(-7.5 * x) * (Math.cos(11 * x) + 0.68 * Math.sin(11 * x));
    }
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill, row highlight | One `Region` behind the items, its `translateX` and width moved with a `Timeline` and `Spring.STRETCH` |
| Gliding when the shape changes | Listen to a child's `layoutX` and `layoutY`, set `translateX` and `translateY` to the difference, and animate them to 0 |
| Which layout fits | Listen to the width of the pane and change the grid's columns |
| Slider, switch | `Slider` with your styles, and a `ToggleButton` with your own skin |

## Replacing a Swing design
Keep the models. `JFXPanel` puts JavaFX inside Swing, so you can move one screen at a time.

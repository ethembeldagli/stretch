# Stretch in LVGL

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For screens on microcontrollers and small devices, in C. Read [PROMPT.md](../PROMPT.md) first; it has the design. Ask me the LVGL version, screen size, memory and inputs before you write code.

## Start
- Put colours in shared `lv_style_t` styles, one set per theme. Use `lv_color_hex`.
- Fonts are the tight part. Convert a `.ttf` of Google Sans Flex into a few sizes and weights with the LVGL font converter, with only the glyphs you need. Width will not move; pick one width and show emphasis with weight. If even that is too big, use a built-in font.
- Touch LVGL only from its own task, or under its lock.

## The spring
```c
#include <math.h>

static int32_t st_spring(const lv_anim_t * a)
{
    if(a->act_time >= a->duration) return a->end_value;
    float t = 0.9f * a->act_time / a->duration;
    float s = 1.0f - expf(-7.5f * t) * (cosf(11 * t) + 0.68f * sinf(11 * t));
    return a->start_value + (int32_t)((a->end_value - a->start_value) * s);
}
/* lv_anim_set_path_cb(&a, st_spring); lv_anim_set_duration(&a, 500); */
```
These names are from LVGL 9. Without fast floating point, make a table once, or use `lv_anim_path_overshoot`.

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | One object behind the items, animating x and width |
| Gliding when the shape changes | Only for screen rotation, and only if frames keep up |
| Less motion | A device setting that skips animations |
| Buttons and encoder | Add parts to an `lv_group_t` and give it to the input device |
| Focus | Outline style on the focus key state |
| Dark and light | A setting; a device may have no system theme |

## Replacing an old design
Keep drivers, logic and stored settings. Measure flash and memory before and after. Change styles first, then one screen at a time.

# Stretch in Dear ImGui

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For tools and debug screens in C++ games and engines. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Set `ImGuiStyle` colours and rounding once, for dark and for light. Use `FrameRounding` 18 and larger rounding for cards. Draw no borders or shadows.
- Load a static `.ttf` of Google Sans Flex, one file per weight. Do not count on changing width. Show emphasis with weight.
- Scale sizes with the display. The tool must stay usable on a high density screen.

```cpp
ImGuiIO& io = ImGui::GetIO();
io.ConfigFlags |= ImGuiConfigFlags_NavEnableKeyboard;
io.ConfigFlags |= ImGuiConfigFlags_NavEnableGamepad;
io.Fonts->AddFontFromFileTTF("fonts/GoogleSansFlex-Regular.ttf", 16.0f);
```
The font file name is an example. Use the one in the project.

## How to do it here
| Design | Here |
|---|---|
| Spring | Keep position and speed per part; step with mass 1, stiffness 574, damping 27 and `io.DeltaTime`, capped and split |
| Sliding pill | Draw it with the window's `ImDrawList` before the labels |
| Gliding when the shape changes | Usually skip it. Docked tools should follow the drag directly |
| Dark and light | Read the system theme from your platform layer, such as SDL, or offer a setting |
| Less motion | A flag that jumps to the end |
| Controller | Navigation is built in once the flag is on and the backend reports the gamepad |
| Focus | Set the navigation highlight colour to the text colour, and check it is easy to see |

Keep dense tables and inspectors dense enough to work, but keep 44 px targets where touch or a controller is used.

## Replacing an old design
Keep window names and IDs, or saved layouts break. Change the shared style first, then remove local `PushStyleColor` calls, then adjust each window.

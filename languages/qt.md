# Stretch in Qt Quick: Python, C++ and C

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For native Windows, Mac and Linux apps. Python uses PySide6, C++ uses Qt directly, and C reaches it through a small C++ file. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Write the interface in QML and keep the work in Python or C++. Connect them with properties, signals and slots. Run anything slow outside the interface thread.
- Font width needs Qt 6.7 or later: `font.variableAxes`. Load Google Sans Flex as a `.ttf` with `FontLoader`.
- Use the `Basic` style, `QtQuick.Controls.Basic`, as the base for your own parts.

```qml
// Stretch.qml, a singleton: add "pragma Singleton" and list it in qmldir
import QtQuick
QtObject {
    property bool dark: Application.styleHints.colorScheme !== Qt.ColorScheme.Light
    property bool calm: false   // your own "less motion" setting
    readonly property color bg: dark ? "#111214" : "#f3f4f6"
    readonly property color raise: dark ? "#1b1d20" : "#ffffff"
    readonly property color text: dark ? "#f5f6f7" : "#111214"
    readonly property color accentSmall: dark ? "#3566f6" : "#2f62f5"
    readonly property int move: calm ? 0 : 500
}
```

```qml
// StretchButton.qml
import QtQuick
import QtQuick.Controls.Basic
Button {
    id: root
    implicitHeight: 52
    leftPadding: 22
    rightPadding: 22
    scale: down && !Stretch.calm ? 0.965 : 1
    Behavior on scale { NumberAnimation { duration: Stretch.move; easing.type: Easing.OutBack; easing.overshoot: 1.9 } }
    contentItem: Text {
        text: root.text
        color: "white"
        font.pixelSize: 16
        font.variableAxes: ({ "wght": 600, "wdth": 100 })
        horizontalAlignment: Text.AlignHCenter
        verticalAlignment: Text.AlignVCenter
    }
    background: Rectangle {
        radius: 18
        color: Stretch.accentSmall
        Rectangle { anchors.fill: parent; anchors.margins: -6; radius: 24; color: "transparent"; border.width: 3; border.color: Stretch.text; visible: root.visualFocus }
    }
}
```

## How to do it here
| Design | Here |
|---|---|
| Spring | `Easing.OutBack` with `overshoot: 1.9`, 500 ms |
| Font width that moves | Animate a number with a `Behavior` and use it in `font.variableAxes` |
| Sliding pill, row highlight | One `Rectangle` behind the items with a `Behavior` on `x`, `y` and `width` |
| Gliding when the shape changes | A `Behavior` on `x` and `y` of the big blocks, or the `move` transition of `Grid` and `Flow` |
| Which layout fits | `GridLayout` with `columns: width > 760 ? 2 : 1` |
| Less motion | Offer your own setting |

## Replacing a Widgets, Tkinter or GTK design
Keep the logic. Qt Widgets can hold a `QQuickWidget`, so move one screen at a time. From Tkinter or GTK, separate the logic first, then rebuild the screens together.

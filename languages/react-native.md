# Stretch in React Native

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For Android and iPhone, with or without Expo. Read [PROMPT.md](../PROMPT.md) first; it has the design.

## Start
- Add Google Sans Flex as a `.ttf`. The web font file in this project won't work here. Newer versions support `fontVariationSettings`; check that yours does on both systems. If not, show emphasis with weight only.
- Put the colours in one file with a dark and a light set, and pick with `useColorScheme()`.
- Use Reanimated for motion, so it doesn't wait for your JavaScript.

```jsx
const stretch = { mass: 1, stiffness: 574, damping: 27 }; // the one spring

function StretchButton({ title, onPress }) {
  const scale = useSharedValue(1), c = useStretchColors(); // your own hook for the colours
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  return (
    <Pressable accessibilityRole="button" onPress={onPress}
      onPressIn={() => { scale.value = withTiming(0.965, { duration: 120 }); }}
      onPressOut={() => { scale.value = withSpring(1, stretch); }}>
      <Animated.View style={[{ minHeight: 52, paddingHorizontal: 22, borderRadius: 18, justifyContent: 'center', alignItems: 'center', backgroundColor: c.accentSmall }, style]}>
        <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>{title}</Text>
      </Animated.View>
    </Pressable>
  );
}
```

## How to do it here
| Design | Here |
|---|---|
| Sliding pill | One `Animated.View` behind the items, placed from `onLayout` |
| Gliding when the shape changes | Reanimated's `LinearTransition.springify()` with the same stiffness and damping |
| Which layout fits | `useWindowDimensions()` or `onLayout`. Not the device name |
| Less motion | Reanimated follows the system setting by default. Keep that |
| Safe areas | `react-native-safe-area-context` |
| Long lists | `FlatList`, never a mapped `ScrollView` |

There is no hover on a phone: show the highlight while a row is pressed, and on focus when a keyboard is connected.

## Replacing a design
Change the colours and text styles first, then the shared components, keeping their props. Keep the navigation library.

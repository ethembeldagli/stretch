# Taxi

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: riders on phones, drivers in their cars and the office that dispatches them.
- **Main screens**: the booking, the driver screen and the fare.
- **Driver in the car**: use Android Auto or CarPlay and their own templates. Show only the next pickup and the route.
- **Booking**: one big action, "Book taxi", with the pickup address shown above it in words.
- **Fare**: show the estimated fare in full before the rider confirms. Never change it after booking without saying why.
- **Map**: a map helps, but the pickup address must also be shown as words.
- **Never go wrong**: a wrong pickup address, a wrong fare, or a driver distracted by the screen. Ask me to confirm the address and fare before a booking is sent.
- **Payment**: ask before charging, and never store full card numbers in my app.

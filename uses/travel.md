# Travel planner

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For planning trips, keeping the itinerary and finding a place to stay.

- **Start with** the trip: its name, its dates and the next thing on the plan.
- **Layout**: days as a list with the items for each. **Wide**: the day list beside a map or the details. **Phone**: one day at a time, with swipe-like movement between days.
- **Parts**: rows for each booking with its time and place, a segmented control for the day or the list view, a select for the currency, and a dialog only when a booking will be removed.
- **Numbers**: times and prices in fixed-width digits. Show the time zone next to each time.
- **Controls**: arrow keys move between days, and Enter opens a booking.
- **Watch out**: show prices with taxes and fees before anything is booked, and keep the booking on the provider's own page. Keep the plan offline once it is saved. Do not store passport numbers here, and do not show a fake "last room" message.

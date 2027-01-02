# Courier

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Who uses it**: drivers on handheld devices or phones, depot staff, and customers who track a parcel.
- **Main screens**: the delivery list, the parcel scan and the signature screen.
- **Handheld use**: large buttons at least 52 px, with gloves and sunlight in mind. Use high contrast.
- **Delivery list**: the next stop at the top, in rows with the address in words.
- **Signature and photo**: capture them on the device and keep them only for that delivery.
- **Tracking page**: show the parcel's status to the customer. Never put the address or name in the web address.
- **Never go wrong**: a parcel given to the wrong person, or a delivery recorded with the wrong address. Ask me to confirm the recipient and address before the delivery is saved.
- **Offline**: save each scan when there is no signal, and show which ones are still waiting to send.

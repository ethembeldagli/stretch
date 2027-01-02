# Industrial panel screen

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

- **Safety first**: a machine panel can start something that moves or heats. The official machine safety rules come first, and an expert must check the setup.
- **Distance**: read at arm's length. Make the machine state the largest text.
- **Hands**: gloves and oil are common. Keep buttons at least 52 px, and use a physical emergency stop where needed.
- **Control**: a start must need a clear confirm, and a mode change must never start the machine.
- **Shows first**: state in words, such as "Running", "Fault" or "Door open", with alarms on top.
- **Always reachable**: emergency stop and alarm silence, at once.
- **Watch out**: a fault is never hidden. Keep every alarm visible until cleared.

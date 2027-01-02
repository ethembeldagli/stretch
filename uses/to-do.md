# To-do list

The design is in [design/](../design/README.md): [colours](../design/colours.md), [type](../design/type.md), [shape](../design/shape.md), [motion](../design/motion.md), [parts](../design/parts.md). PROMPT.md holds the same values, so you don't need both.

For keeping tasks, ticking them off and deciding what comes next.

- **Start with** the list of tasks for today, with a field at the top to add one.
- **Layout**: tasks as rows, grouped by list or by date. **Wide**: the lists on the left and the tasks beside them. **Phone**: one list at a time, with back.
- **Parts**: rows for tasks with a tick on the left, a segmented control for all, open and done, a select for the list, and a switch for repeating tasks.
- **Motion**: a ticked task moves to done with the spring. A task that is added slides in from the top.
- **Controls**: Enter adds a task, Space ticks the chosen one, and Delete asks before removing it.
- **Watch out**: a deleted task can be undone for a short time, with a toast that says so. Never move tasks around without the person asking. Do not show overdue counts in red only; say them in words.

import type { TestConfig } from "../../main.test";

// A row's class keeps its static parts in the row's template: a patch writes only
// the toggled item, flipping a paired row and creating rows with it on and off.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      rows: [
        { id: 1, label: "a", selected: true },
        { id: 2, label: "b", selected: false },
      ],
    },
    {
      rows: [
        { id: 1, label: "a", selected: false },
        { id: 2, label: "b", selected: true },
        { id: 3, label: "c", selected: true },
        { id: 4, label: "d", selected: false },
      ],
    },
    {
      rows: [
        { id: 2, label: "b", selected: false },
        { id: 4, label: "d", selected: true },
      ],
    },
  ],
};

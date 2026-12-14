import type { TestConfig } from "../../main.test";

// `patch-loop-row-fn-chosen-by-row-value` through a dynamic tag each row shows: a patch changing
// only the row's `y` keeps its function, as its child's log shows.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      items: [
        { id: "a", x: 1, y: 1, show: true },
        { id: "b", x: 1, y: 1, show: false },
      ],
    },
    {
      items: [
        { id: "a", x: 1, y: 2, show: true },
        { id: "b", x: 1, y: 2, show: true },
      ],
    },
    {
      items: [
        { id: "a", x: 1, y: 3, show: true },
        { id: "b", x: 1, y: 3, show: true },
        { id: "c", x: 1, y: 3, show: true },
      ],
    },
  ],
};

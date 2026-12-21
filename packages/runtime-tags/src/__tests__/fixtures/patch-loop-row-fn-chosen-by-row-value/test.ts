import type { TestConfig } from "../../main.test";

// A row's child shows a function the row chooses by `item.y`, which neither function reads, and logs
// whether it is new: a patch changing only one row's `y` keeps that row's function (main makes it
// anew; identity isn't compared with its client render).
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      items: [
        { id: "a", x: 1, y: 1 },
        { id: "b", x: 1, y: 1 },
      ],
    },
    {
      items: [
        { id: "a", x: 1, y: 2 },
        { id: "b", x: 1, y: 1 },
      ],
    },
    {
      items: [
        { id: "b", x: 1, y: 3 },
        { id: "a", x: 1, y: 2 },
        { id: "c", x: 1, y: 1 },
      ],
    },
    {
      items: [
        { id: "b", x: 1, y: 3 },
        { id: "a", x: 1, y: 2 },
        { id: "c", x: 1, y: 4 },
      ],
    },
  ],
};

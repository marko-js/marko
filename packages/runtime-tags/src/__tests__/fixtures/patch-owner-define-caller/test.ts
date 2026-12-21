import type { TestConfig } from "../../main.test";

// A direct call binds through the row that called it, even when rows move.
export const config: TestConfig = {
  patches: true,
  steps: [
    {
      items: [
        { id: 1, text: "a" },
        { id: 2, text: "b" },
      ],
      label: "x",
    },
    {
      items: [
        { id: 2, text: "b2" },
        { id: 3, text: "c" },
      ],
      label: "y",
    },
    (document: Document) => document.querySelector("p")!.click(),
  ],
};

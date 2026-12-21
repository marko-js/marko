import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  patches: true,
  steps: [
    {
      list: [
        { id: 1, cents: 500 },
        { id: 2, cents: 1500 },
      ],
    },
    (doc: Document) => doc.querySelector("button")!.click(),
    {
      list: [
        { id: 1, cents: 2500 },
        { id: 3, cents: 800 },
      ],
    },
  ],
};

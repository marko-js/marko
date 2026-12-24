import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const getText = (element: Element) => element.textContent;
const shows = (expected: string[]) => (document: Document) =>
  assert.deepEqual(
    Array.from(document.querySelectorAll("p"), getText),
    expected,
  );

export const config: TestConfig = {
  steps: [
    {
      items: [
        { name: "Shirt", price: 5 },
        { name: "Hat", price: 3 },
      ],
    },
    shows(["S $5, M $5", "S $3, M $3"]),
    (document: Document) => document.querySelector("button")!.click(),
    shows(["S $3, M $3", "S $5, M $5"]),
  ],
};

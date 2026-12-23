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
        { name: "a", size: 1 },
        { name: "b", size: 2 },
      ],
    },
    shows(["Small", "Large"]),
    (document: Document) => document.querySelector("button")!.click(),
    shows(["Large", "Small"]),
  ],
};

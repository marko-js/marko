import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const getText = (element: Element) => element.textContent;

export const config: TestConfig = {
  steps: [
    { users: [{ name: "Ada", id: "ada", friend: "Bob" }] },
    (document: Document) =>
      assert.deepEqual(Array.from(document.querySelectorAll("p"), getText), [
        "Ada",
        "Bob knows Ada",
      ]),
  ],
};

import assert from "node:assert";

import type { TestConfig } from "../../main.test";

const getText = (element: Element) => element.textContent;

export const config: TestConfig = {
  steps: [
    {
      items: [
        {
          name: "Fruit",
          kind: "food",
          children: [{ name: "Apple" }, { name: "Pear" }],
        },
      ],
    },
    (document: Document) =>
      assert.deepEqual(Array.from(document.querySelectorAll("p"), getText), [
        "Fruit (food) / Apple",
        "Fruit (food) / Pear",
      ]),
  ],
};

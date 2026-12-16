import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

// Each row's draft follows its row and the shared prefix until typed in; a row
// created later starts at its own value.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    {
      prefix: "",
      rows: [
        { id: 1, name: "a" },
        { id: 2, name: "b" },
      ],
    },
    {
      prefix: "x-",
      rows: [
        { id: 1, name: "a" },
        { id: 2, name: "b" },
      ],
    },
    typeInSecond,
    {
      prefix: "y-",
      rows: [
        { id: 1, name: "A" },
        { id: 2, name: "B" },
      ],
    },
    shows("y-A", "typed"),
    {
      prefix: "y-",
      rows: [
        { id: 2, name: "B" },
        { id: 3, name: "c" },
      ],
    },
    shows("typed", "y-c"),
  ],
};

function typeInSecond(document: Document) {
  const input = document.querySelectorAll("input")[1];
  input.value = "typed";
  input.dispatchEvent(
    new document.defaultView!.Event("input", { bubbles: true }),
  );
}

function shows(...values: string[]) {
  return named(function assertShown(document: Document) {
    assert.deepEqual(
      Array.from(document.querySelectorAll("input"), (input) => input.value),
      values,
    );
  });
}

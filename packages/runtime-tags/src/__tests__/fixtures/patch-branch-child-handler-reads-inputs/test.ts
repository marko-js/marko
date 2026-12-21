import type { TestConfig } from "../../main.test";

const pick = (document: Document) => {
  document.querySelector("button")!.click();
};

// A handler reading two inputs, passed to a child inside a branch: the child's
// mask composes one group from both, a click reads the patched values, and a patch
// keeps the handler.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, a: "x", b: 1 },
    pick,
    { show: true, a: "y", b: 2 },
    pick,
    { show: false, a: "z", b: 3 },
    { show: true, a: "w", b: 4 },
    pick,
  ],
};

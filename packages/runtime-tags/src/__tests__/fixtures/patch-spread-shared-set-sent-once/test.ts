import type { TestConfig } from "../../main.test";

// Rows spreading one set share it on the wire, its `true` and number as they are.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: ["x", "y"], link: { title: "a", hidden: true, tabindex: 1 } },
    { items: ["x", "y"], link: { title: "b", hidden: true, tabindex: 1 } },
  ],
};

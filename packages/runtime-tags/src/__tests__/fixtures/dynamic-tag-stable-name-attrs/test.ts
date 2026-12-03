import type { TestConfig } from "../../main.test";

// A `<define>` renders through a `<const>` as a dynamic tag, with an attribute
// from input.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: 1, y: "y" },
    { x: 2, y: "y" },
    { x: 1, y: "z" },
  ],
};

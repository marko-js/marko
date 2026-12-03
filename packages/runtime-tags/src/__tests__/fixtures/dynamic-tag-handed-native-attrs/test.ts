import type { TestConfig } from "../../main.test";

// A child renders the native tag name it is handed, with a class from its
// caller.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: 1, y: "y" },
    { x: 2, y: "y" },
    { x: 1, y: "z" },
  ],
};

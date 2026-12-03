import type { TestConfig } from "../../main.test";

// A child renders the content it is handed with an attribute, and both read
// input.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { x: 1, y: "y" },
    { x: 2, y: "y" },
    { x: 1, y: "z" },
  ],
};

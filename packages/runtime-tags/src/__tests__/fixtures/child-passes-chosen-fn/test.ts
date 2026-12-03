import type { TestConfig } from "../../main.test";
// A function the caller picks by input passes through a child to a script that
// runs once per change of the choice or of what the chosen function reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { title: "a" },
    { title: "a", upper: true },
    { title: "b", upper: true },
    { title: "b", upper: true },
  ],
};

import type { TestConfig } from "../../main.test";
// A child's script calls the function its caller picks by input: it runs once
// per change of the choice or of what the chosen function reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { title: "a" },
    { title: "a", upper: true },
    { title: "b", upper: true },
    { title: "b", upper: true },
  ],
};

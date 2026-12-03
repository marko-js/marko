import type { TestConfig } from "../../main.test";
// The script calls the function input picks: it runs once per change of the
// chosen function.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { title: "a", upper: false },
    { title: "a", upper: true },
    { title: "b", upper: true },
    { title: "b", upper: true },
  ],
};

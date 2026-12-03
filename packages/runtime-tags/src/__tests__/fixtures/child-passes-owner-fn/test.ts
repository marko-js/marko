import type { TestConfig } from "../../main.test";
// A function the caller defines passes through a child to a script that runs
// once per change of what the function reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ title: "a" }, { title: "b" }, { title: "b" }],
};

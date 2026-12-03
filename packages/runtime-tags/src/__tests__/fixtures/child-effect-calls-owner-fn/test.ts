import type { TestConfig } from "../../main.test";
// A child's script calls a function its caller defines: it runs once per
// change of what the function reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ title: "a" }, { title: "b" }, { title: "b" }],
};

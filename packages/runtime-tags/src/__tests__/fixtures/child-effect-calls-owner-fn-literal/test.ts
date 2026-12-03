import type { TestConfig } from "../../main.test";
// A child's script calls a method its caller passes: it runs once per change
// of what the method reads.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ title: "a" }, { title: "b" }, { title: "b" }],
};

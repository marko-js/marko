import type { TestConfig } from "../../main.test";

// A child's effect calls a function in an attribute tag's content that reads
// the content's param: it runs again when input changes that param.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ v: "a" }, { v: "b" }, { v: "b" }],
};

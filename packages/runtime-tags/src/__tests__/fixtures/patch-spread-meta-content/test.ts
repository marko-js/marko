import type { TestConfig } from "../../main.test";

// A `<meta>`'s `content` is an attribute, which no other element has.
export const config: TestConfig = {
  patches: true,
  steps: [{ text: "a" }, { text: "b" }],
};

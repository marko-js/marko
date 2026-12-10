import type { TestConfig } from "../../main.test";

// A spread leaves out the attribute a static one after it overrides.
export const config: TestConfig = {
  patches: true,
  steps: [
    { attrs: { id: "SECRET_a", title: "a" } },
    { attrs: { id: "SECRET_b", title: "b" } },
  ],
};

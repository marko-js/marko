import type { TestConfig } from "../../main.test";

// A nullish spread ships as an empty set, which removes what the last one set.
export const config: TestConfig = {
  patches: true,
  steps: [{ attrs: { title: "a" } }, { attrs: null }],
};

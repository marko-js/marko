import type { TestConfig } from "../../main.test";

// A native tag given args renders the first as its input.
export const config: TestConfig = {
  patches: true,
  steps: [
    { tag: "p", v: "a" },
    { tag: "p", v: "b" },
  ],
};

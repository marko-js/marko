import type { TestConfig } from "../../main.test";

// A native tag with a body of its own renders it, not the `content` its input carries.
export const config: TestConfig = {
  patches: true,
  steps: [
    { tag: "p", title: "a" },
    { tag: "p", title: "b" },
  ],
};

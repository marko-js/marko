import type { TestConfig } from "../../main.test";

// An element with a body of its own renders it, not the `content` its spread carries.
export const config: TestConfig = {
  patches: true,
  steps: [{ title: "a" }, { title: "b" }],
};

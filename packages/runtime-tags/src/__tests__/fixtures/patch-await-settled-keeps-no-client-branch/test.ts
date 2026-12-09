import type { TestConfig } from "../../main.test";

// An `<await>` settled at once renders its body now, so nothing waits on it to
// keep content for the client.
export const config: TestConfig = {
  patches: true,
  steps: [
    { tag: "div", note: "a", v: "x" },
    { tag: "div", note: "b", v: "y" },
  ],
};

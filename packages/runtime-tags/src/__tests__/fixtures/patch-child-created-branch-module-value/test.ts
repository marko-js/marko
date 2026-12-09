import type { TestConfig } from "../../main.test";

// A child calls a `<define>` in a branch its input chooses, passing a module value: a patch
// creating the branch writes the server's text, and under a caller's state the client reruns it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", show: false },
    { label: "b", show: true },
    { label: "c", show: true },
  ],
};

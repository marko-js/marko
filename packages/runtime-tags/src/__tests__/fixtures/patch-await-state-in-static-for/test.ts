import type { TestConfig } from "../../main.test";

// An `<await>` of client state in a `<for>` no patch changes: its body, which
// the server's copy renders after the row, still takes the patch's value.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};

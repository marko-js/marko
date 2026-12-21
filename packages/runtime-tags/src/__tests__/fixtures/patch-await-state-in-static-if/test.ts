import type { TestConfig } from "../../main.test";

// An `<await>` of client state in an `<if>` no patch changes: its body, which
// the server's copy renders after the branch, still takes the patch's value.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};

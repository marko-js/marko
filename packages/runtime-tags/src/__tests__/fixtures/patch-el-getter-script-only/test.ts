import type { TestConfig } from "../../main.test";

// An element's getter only a script reads is never written, so it registers
// nothing and a patch page links no bind feature for it.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};

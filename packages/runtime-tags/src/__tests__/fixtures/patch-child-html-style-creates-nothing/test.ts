import type { TestConfig } from "../../main.test";

// A page whose patches create nothing, with an `<html-style>` at a known child's root:
// the nonce feature the child links brings no shell runtime, as `sizes.json` holds.
export const config: TestConfig = {
  patches: true,
  steps: [{ label: "a" }, { label: "b" }],
};

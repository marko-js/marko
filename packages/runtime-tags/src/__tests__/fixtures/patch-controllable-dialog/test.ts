import type { TestConfig } from "../../main.test";

// A controlled dialog shows each page's `open=`, as a client render does, and no
// patch calls its handler.
export const config: TestConfig = {
  patches: true,
  steps: [{ open: false }, { open: true }, { open: false }],
};

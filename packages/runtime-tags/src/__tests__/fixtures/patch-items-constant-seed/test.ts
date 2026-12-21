import type { TestConfig } from "../../main.test";

// Constant items a child's created branch renders seed its setup entry, which
// applies over the shell's static parts.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, note: "a" },
    { show: true, note: "b" },
    { show: true, note: "c" },
  ],
};

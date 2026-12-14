import type { TestConfig } from "../../main.test";

// The caller can edit the label, so the client also needs the resolved value.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }],
};

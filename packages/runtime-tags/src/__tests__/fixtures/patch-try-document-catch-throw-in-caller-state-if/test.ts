import type { TestConfig } from "../../main.test";

// The caller’s condition still throws when the child restores its body.
export const config: TestConfig = {
  patches: true,
  steps: [{ data: {} }, { data: {}, n: 1 }],
};

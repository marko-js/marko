import type { TestConfig } from "../../main.test";

// Even a body with no writes needs its shell to replace a previous catch.
export const config: TestConfig = {
  patches: true,
  steps: [{ boom: false }, { boom: true }, { boom: false }],
};

import type { TestConfig } from "../../main.test";

// Even a body with no writes needs its shell to replace a previous catch.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [{ boom: false }, { boom: true }, { boom: false }],
};

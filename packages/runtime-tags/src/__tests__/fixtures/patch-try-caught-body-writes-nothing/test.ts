import type { TestConfig } from "../../main.test";

// A static body needs only its shell to replace a catch.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [{ boom: false }, { boom: true }, { boom: false }],
};

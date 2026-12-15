import type { TestConfig } from "../../main.test";

// Even a static body needs a document load to leave a catch.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: [{ boom: false }, { boom: true }, { boom: false }],
};

import type { TestConfig } from "../../main.test";

// A new failure replaces the document error. A success needs the document.
export const config: TestConfig = {
  patches: true,
  expect_rejection: true,
  // Debug reports why the document is needed.
  skip_parity: true,
  steps: [
    { message: "x", boom: true },
    { message: "y", boom: true },
    { message: "ok" },
  ],
};

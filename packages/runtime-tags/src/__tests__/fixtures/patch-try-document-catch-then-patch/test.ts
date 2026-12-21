import type { TestConfig } from "../../main.test";

// A repeated failure replaces the document error. Success restores only the caught body.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { message: "x", boom: true },
    { message: "y", boom: true },
    { message: "ok" },
  ],
};

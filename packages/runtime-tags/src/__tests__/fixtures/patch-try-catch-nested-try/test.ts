import type { TestConfig } from "../../main.test";

// The outer catch destroys the inner try. A successful navigation restores both.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { check: () => "ok", promise: Promise.resolve("v1") },
    {
      check: () => {
        throw new Error("boom");
      },
      promise: Promise.resolve("v2"),
    },
    { check: () => "ok", promise: Promise.resolve("v3") },
  ],
};

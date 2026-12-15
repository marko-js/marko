import type { TestConfig } from "../../main.test";

// A try inside a branch recovers in place and also works after the branch is recreated.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: () => [
    { show: false },
    { show: true, message: "ok" },
    { show: true, message: "x", boom: true },
    { show: false },
    { show: true, message: "again" },
    { show: true, message: "y", boom: true },
    { show: true, message: "back" },
  ],
};

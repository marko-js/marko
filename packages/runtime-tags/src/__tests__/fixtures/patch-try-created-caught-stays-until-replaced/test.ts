import type { TestConfig } from "../../main.test";

// A try created by a patch recovers from a failed fill while its parent stays mounted.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { show: false, fail: true, label: "a" },
    { show: true, fail: true, label: "b" },
    { show: true, fail: false, label: "c" },
    { show: true, fail: true, label: "c2" },
    { show: false, fail: false, label: "d" },
    { show: true, fail: false, label: "e" },
  ],
};

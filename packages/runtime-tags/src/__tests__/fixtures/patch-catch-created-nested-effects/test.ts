import type { TestConfig } from "../../main.test";

// The new catch mounts effects in its conditional, rows and content.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: [
    { msg: "a", show: true, items: [1], v: 1 },
    { fail: true, msg: "b", show: true, items: [1], v: 1 },
    { fail: true, msg: "c", show: true, items: [1, 2], v: 2 },
    { msg: "d", show: true, items: [1], v: 3 },
  ],
};

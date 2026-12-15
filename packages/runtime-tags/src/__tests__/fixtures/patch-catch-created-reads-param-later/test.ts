import type { TestConfig } from "../../main.test";

// Each navigation supplies the parameter for the branch it renders.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { msg: "a" },
    { fail: true, msg: "b" },
    { fail: true, msg: "c" },
    { msg: "d" },
  ],
};

import type { TestConfig } from "../../main.test";

// Each navigation supplies the parameter for the branch it renders.
export const config: TestConfig = {
  patches: "POST",
  steps: [
    { msg: "a" },
    { fail: true, msg: "b" },
    { fail: true, msg: "c" },
    { msg: "d" },
  ],
};

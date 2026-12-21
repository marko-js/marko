import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, a: "a", b: 0 },
    { on: false, a: "b", b: 0 },
    { on: true, a: "c", b: 1 },
  ],
};

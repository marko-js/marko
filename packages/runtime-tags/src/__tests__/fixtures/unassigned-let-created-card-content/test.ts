import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { on: false, n: "a" },
    { on: true, n: "a" },
  ],
};

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: true, v: "a" },
    { show: true, v: "b" },
    { show: true, v: "b" },
  ],
};

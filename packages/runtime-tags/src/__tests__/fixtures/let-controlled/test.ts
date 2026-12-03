import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { v: "a", w: "1" },
    { v: "b", w: "2" },
  ],
};

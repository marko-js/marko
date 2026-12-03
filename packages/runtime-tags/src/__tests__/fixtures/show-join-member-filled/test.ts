import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { which: true, id: "a" },
    { which: true, id: "b" },
    { which: false, id: "c" },
    { which: true, id: "d" },
  ],
};

import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, which: true, id: "a" },
    { show: true, which: true, id: "b" },
    { show: true, which: false, id: "c" },
    { show: false, which: true, id: "d" },
    { show: true, which: true, id: "e" },
  ],
};

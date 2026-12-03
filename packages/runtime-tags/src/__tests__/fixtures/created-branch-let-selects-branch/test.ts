import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, open: true, label: "a" },
    { show: true, open: true, label: "b" },
    { show: true, open: true, label: "c" },
    { show: false, open: false, label: "d" },
    { show: true, open: false, label: "e" },
  ],
};

import type { TestConfig } from "../../main.test";

// A patch moves the defaults of a checkbox and radios, and each keeps what it shows.
export const config: TestConfig = {
  patches: true,
  compare_defaults: true,
  steps: [
    { on: false, size: "s" },
    { on: true, size: "m" },
  ],
};

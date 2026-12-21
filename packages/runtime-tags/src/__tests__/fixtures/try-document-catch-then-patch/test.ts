import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { message: "x", boom: true },
    { message: "y", boom: true },
    { message: "ok" },
  ],
};

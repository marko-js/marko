import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { prefix: "old-", label: "a" },
    { prefix: "new-", label: "b" },
  ],
};

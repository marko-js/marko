import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { v: Promise.resolve("a") },
    { v: Promise.resolve("b") },
    { v: Promise.resolve("b") },
  ],
};

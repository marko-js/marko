import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [{ items: ["a", "b"] }, { items: ["c", "d"] }, { items: ["e", "f"] }],
};

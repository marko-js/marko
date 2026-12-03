import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { items: [{ v: "a" }] },
    { items: [{ v: "b" }] },
    { items: [{ v: "b" }] },
  ],
};

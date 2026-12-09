import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { color: "red", brand: "blue" },
    { color: "green", brand: "blue" },
  ],
};

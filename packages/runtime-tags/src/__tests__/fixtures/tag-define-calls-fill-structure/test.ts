import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  steps: [
    { a: "A", x: true, y: false },
    { a: "B", x: false, y: true },
    { a: "C", x: true, y: true },
  ],
};

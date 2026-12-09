import type { TestConfig } from "../../main.test";

// Items turned on in another order than declared.
export const config: TestConfig = {
  patches: true,
  steps: [
    { a: false, b: false },
    { a: false, b: true },
    { a: true, b: true },
  ],
};

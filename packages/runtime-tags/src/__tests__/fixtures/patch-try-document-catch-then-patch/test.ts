import type { TestConfig } from "../../main.test";

// A document error can be replaced by another error and then by a successful body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { message: "x", boom: true },
    { message: "y", boom: true },
    { message: "ok" },
  ],
};

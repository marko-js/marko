import type { TestConfig } from "../../main.test";

// A `<try>` body that reads input throws during the server render: the
// document holds its `@catch`.
export const config: TestConfig = {
  steps: [{ message: "x", boom: true }],
};

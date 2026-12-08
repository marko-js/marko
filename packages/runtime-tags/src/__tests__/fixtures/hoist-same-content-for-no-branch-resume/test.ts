import type { TestConfig } from "../../main.test";

// A row that reads its element before declaring it resumes nothing around the
// row, so the loop writes no branch scopes.
export const config: TestConfig = {
  steps: [{ items: ["a", "b", "c"] }],
};

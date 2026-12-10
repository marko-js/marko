import type { TestConfig } from "../../main.test";

// A style item ships the text the page renders of a value with its own `toString`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { color: "red" },
    { color: { SECRET_shade: 1, toString: () => "blue" } },
  ],
};

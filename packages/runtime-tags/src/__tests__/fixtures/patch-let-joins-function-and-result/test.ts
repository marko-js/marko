import type { TestConfig } from "../../main.test";

// Both fields join with label. One holds the result of get, the other
// holds the function the client calls on each update.
export const config: TestConfig = {
  patches: true,
  steps: [
    { name: "a-", prefix: "old-", label: "one" },
    { name: "a-", prefix: "new-", label: "two" },
  ],
};

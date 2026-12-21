import type { TestConfig } from "../../main.test";

// The spread hides the index at compile time. The server can still render the text.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a", items: [] },
    { show: true, label: "b", items: [] },
  ],
};

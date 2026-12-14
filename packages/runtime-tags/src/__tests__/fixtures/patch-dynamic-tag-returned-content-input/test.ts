import type { TestConfig } from "../../main.test";

// The returned button renders on the client. Its closure still needs the label.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, label: "a", first: false },
    { show: true, label: "b", first: false },
    { show: true, label: "c", first: false },
    { show: true, label: "d", first: true },
    { show: true, label: "e", first: false },
  ],
};

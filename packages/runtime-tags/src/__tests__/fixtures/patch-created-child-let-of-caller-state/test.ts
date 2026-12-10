import type { TestConfig } from "../../main.test";

// A patch creates a scope whose child computes on a `<let>` made with it.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: [
    { show: false, start: 1, label: "a" },
    { show: true, start: 2, label: "b" },
    { show: true, start: 3, label: "c" },
  ],
};

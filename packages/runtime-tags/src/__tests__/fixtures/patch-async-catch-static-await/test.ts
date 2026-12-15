import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [{ label: "a" }, { label: "b" }],
};

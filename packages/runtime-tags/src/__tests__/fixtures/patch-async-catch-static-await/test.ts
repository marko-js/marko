import type { TestConfig } from "../../main.test";
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [{ label: "a" }, { label: "b" }],
};

import type { TestConfig } from "../../main.test";

// A patch that creates an `@catch` body writes its `<style>` declaration from
// the error.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ show: false }, { show: true }],
};

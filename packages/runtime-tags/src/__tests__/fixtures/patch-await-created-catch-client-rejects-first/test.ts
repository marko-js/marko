import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// The client can catch before the server reports the same failure.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [{ show: false }, navigate(() => ({ show: true })), wait],
};

import type { TestConfig } from "../../main.test";

// The document catches the error. Restoring the body reruns the client branch and it throws again.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [{ data: {} }, { data: {}, n: 1 }],
};

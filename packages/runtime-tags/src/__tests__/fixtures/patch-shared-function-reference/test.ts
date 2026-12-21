import type { TestConfig } from "../../main.test";

// Calling a method keeps the whole input. Its two references to read must
// resolve to the same function, even when a patch replaces the input.
export const config: TestConfig = {
  patches: true,
  same_input_divergence:
    "A server-built object read whole re-runs its effect when written, as a document load would.",
  steps: [{ label: "a" }, { label: "b" }, { label: "c" }],
};

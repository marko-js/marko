import type { TestConfig } from "../../main.test";

const error = (status: number) =>
  Object.assign(new Error("SHOWN_message"), { status });

// Each error selects a branch that reads the latest parameter.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    { error: error(404), label: "b" },
    { error: error(500), label: "c" },
    { label: "d" },
  ],
};

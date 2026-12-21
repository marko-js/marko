import type { TestConfig } from "../../main.test";

// A dynamic tag in a created `@catch` renders, by its tag variable, a template
// whose shell joins its setup at load, as one composing a child's does.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { fail: false, label: "a", big: true },
    { fail: true, label: "b", big: true },
    { fail: true, label: "c", big: false },
    { fail: true, label: "d", big: true },
  ],
};

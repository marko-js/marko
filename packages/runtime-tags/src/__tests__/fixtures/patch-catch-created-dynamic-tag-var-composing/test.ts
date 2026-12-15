import type { TestConfig } from "../../main.test";

// A dynamic tag in a created `@catch` renders, by its tag variable, a template
// whose shell joins its setup at load, as one composing a child's does.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: [
    { fail: false, label: "a", big: true },
    { fail: true, label: "b", big: true },
    { fail: true, label: "c", big: false },
    { fail: true, label: "d", big: true },
  ],
};

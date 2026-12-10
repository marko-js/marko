import type { TestConfig } from "../../main.test";

// A dialog given no change handler keeps the `open` state it was created with, as a
// client render does: `open=` is only where it starts.
export const config: TestConfig = {
  patches: true,
  // A fresh load of the new page starts the dialog at its new `open=`.
  skip_fresh_render: true,
  steps: [{ open: false }, { open: true }, { open: false }],
};

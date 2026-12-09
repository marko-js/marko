import type { TestConfig } from "../../main.test";

// Debug builds throw as a patch turns on a toggle a style import read already
// writes; no document renders the second input, whose render would throw too.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  skip_optimize: true,
  skip_documents: true,
  steps: [{ on: false }, { on: true }],
};

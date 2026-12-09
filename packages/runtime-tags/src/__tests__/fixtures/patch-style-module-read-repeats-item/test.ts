import type { TestConfig } from "../../main.test";

// A patch render checks a module read's style properties against the items it
// writes, as the page's render does in debug builds.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  skip_optimize: true,
  steps: [{ tint: "red" }],
};

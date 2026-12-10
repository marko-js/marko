import type { TestConfig } from "../../main.test";

// A document's missing range bound is still named in a patch build's debug render.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  error_dom: true,
  skip_optimize: true,
  steps: [{}],
};

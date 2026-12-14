import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  error_dom: true,
  error_html: true,
  skip_optimize: true,
  steps: [{ target: "html" }],
};

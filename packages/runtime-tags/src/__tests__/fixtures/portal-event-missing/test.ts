import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  equivalent: false,
  skip_optimize: true,
  error_dom: true,
  error_html: true,
  steps: [{ target: "#missing" }],
};

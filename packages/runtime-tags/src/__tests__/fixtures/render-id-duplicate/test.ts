import type { TestConfig } from "../../main.test";

// Both inline scripts register before the page entry runs.
export const config: TestConfig = {
  steps: [{}],
  skip_csr: true,
  skip_optimize: true,
  error_html: true,
};

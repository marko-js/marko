import type { TestConfig } from "../../main.test";

// A patch toggles a style import read's names one by one, so debug builds throw
// as the server writes one spaced otherwise, as the client does as it toggles it.
export const config: TestConfig = {
  patches: true,
  error_html: true,
  skip_optimize: true,
  steps: [{ on: false }, { on: true }],
};

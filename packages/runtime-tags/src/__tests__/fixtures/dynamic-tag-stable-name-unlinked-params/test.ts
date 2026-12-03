import type { TestConfig } from "../../main.test";

// A `<define>` renders through a `<const>` as a dynamic tag, and input toggles
// the content it shows.
export const config: TestConfig = {
  equivalent: false,
  steps: [{ show: false }, { show: true }, { show: false }, { show: true }],
};

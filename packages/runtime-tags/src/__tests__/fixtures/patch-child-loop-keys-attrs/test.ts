import type { TestConfig } from "../../main.test";

// Attributes rendering two loops' keys guard the element's marker by both
// collections' caller groups together.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [1], cols: [1, 2] },
    { rows: [1, 2], cols: [2] },
  ],
};

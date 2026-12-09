import type { TestConfig } from "../../main.test";

// A key holding several class names patches each name, as the client toggles them.
export const config: TestConfig = {
  patches: true,
  steps: [{ on: false }, { on: true }, { on: false }],
};

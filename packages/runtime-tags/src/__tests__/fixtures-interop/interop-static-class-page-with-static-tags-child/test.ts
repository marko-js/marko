import type { TestConfig } from "../../main.test";

// Nothing resumes, so what crosses into the Tags child must not load the compat runtime.
export const config: TestConfig = {
  steps: [{}],
};

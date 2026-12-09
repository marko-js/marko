import type { TestConfig } from "../../main.test";

// A class item ships whether its name renders, never the value deciding it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { user: undefined },
    { user: { name: "SECRET_name" } },
    { user: null },
  ],
};

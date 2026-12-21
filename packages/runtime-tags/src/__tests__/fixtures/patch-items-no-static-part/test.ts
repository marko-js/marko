import type { TestConfig } from "../../main.test";

// Items over no static part patch one at a time, as a client update writes them:
// turning the last one off leaves an empty `class` and `style`, as it does there.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, color: "red" },
    { on: false, color: undefined },
  ],
};

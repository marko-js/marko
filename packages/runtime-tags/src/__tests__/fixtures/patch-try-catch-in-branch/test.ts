import type { TestConfig } from "../../main.test";

// A `<try>` in a branch, built by the branch's shell (`key=id…`): a throw shows the `@catch`,
// which later patches keep, and hiding then showing the branch creates the try anew with its body.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: () => [
    { show: false },
    { show: true, message: "ok" },
    { show: true, message: "x", boom: true },
    { show: false },
    { show: true, message: "again" },
    { show: true, message: "y", boom: true },
    { show: true, message: "back" },
  ],
};

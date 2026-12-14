import type { TestConfig } from "../../main.test";

// A fill's throw catches a `<try>`: later patches leave its `@catch`, even once the body would
// render, until the `<try>` is created anew, whose body renders.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later input lacks.
  skip_fresh_render: true,
  steps: [
    { show: false, fail: true, label: "a" },
    { show: true, fail: true, label: "b" },
    { show: true, fail: false, label: "c" },
    { show: true, fail: true, label: "c2" },
    { show: false, fail: false, label: "d" },
    { show: true, fail: false, label: "e" },
  ],
};

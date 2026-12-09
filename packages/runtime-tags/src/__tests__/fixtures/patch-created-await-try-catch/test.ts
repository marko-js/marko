import type { TestConfig } from "../../main.test";

// A constant promise in a `<try>` of a server-chosen `<if>` rejects on its second and third
// renders: the paired, then the created branch reach the `@catch`, which later patches keep.
export const config: TestConfig = {
  patches: true,
  // Renders server module state (a static counter), which a client render
  // counts on its own.
  skip_csr: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: [
    { show: true },
    { show: true },
    { show: false },
    { show: true },
    { show: true },
  ],
};

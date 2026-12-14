import type { TestConfig } from "../../main.test";

// The second and third renders reject. The next successful render restores the body.
export const config: TestConfig = {
  patches: true,
  // Renders server module state (a static counter), which a client render
  // counts on its own.
  skip_csr: true,
  // A fresh render would advance the module counter.
  skip_fresh_render: true,
  steps: [
    { show: true },
    { show: true },
    { show: false },
    { show: true },
    { show: true },
  ],
};

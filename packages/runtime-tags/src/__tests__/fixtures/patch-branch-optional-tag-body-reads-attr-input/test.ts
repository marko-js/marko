import type { TestConfig } from "../../main.test";

// An optional native tag in a branch: its body's read of an input is guarded by
// the structure the tag's other inputs select, beside the read's own.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: true, wrap: true, a: "x", b: "1" },
    { show: true, wrap: true, a: "y", b: "1" },
    { show: true, wrap: false, a: "y", b: "2" },
    { show: true, wrap: true, a: "z", b: "3" },
    { show: false, wrap: true, a: "w", b: "3" },
    { show: true, wrap: true, a: "v", b: "4" },
  ],
};

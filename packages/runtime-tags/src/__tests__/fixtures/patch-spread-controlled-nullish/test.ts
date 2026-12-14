import type { TestConfig } from "../../main.test";

// A claiming spread ships its controlled names nullish or `false` too: its controllable
// claims them by name, and a field takes the default it writes.
export const config: TestConfig = {
  patches: true,
  // A `<details>` keeps its live `open`; a fresh render shows the new one.
  skip_fresh_render: true,
  steps: [
    {
      field: { value: "SHOWN_a" },
      box: { type: "checkbox", checked: true },
      more: { open: true },
    },
    {
      field: { value: null },
      box: { type: "checkbox", checked: false },
      more: { open: false },
    },
    {
      field: { value: "SHOWN_b" },
      box: { type: "checkbox", checked: true },
      more: { open: true },
    },
  ],
};

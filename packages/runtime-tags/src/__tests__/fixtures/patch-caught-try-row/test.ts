import type { TestConfig } from "../../main.test";

// A caught `<try>` in a keyed row the navigations keep stays caught, while it
// throws and once its body renders, beside rows created anew.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: [
    { rows: [{ key: 1, fail: true }] },
    { rows: [{ key: 1, fail: true }, { key: 2 }] },
    {
      rows: [
        { key: 1, fail: true },
        { key: 3, fail: true },
      ],
    },
    { rows: [{ key: 1 }, { key: 3, fail: true }] },
  ],
};

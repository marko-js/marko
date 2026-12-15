import type { TestConfig } from "../../main.test";

// A `@catch` reading no error but `$global`, which a patch creates, mounts the effects in it, its
// `<if>`, its `<for>` and its content from their entries (each reads a param), and follows later fills.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { msg: "a", show: true, items: [1], v: 1, $global: { label: "g1" } },
    {
      fail: true,
      msg: "b",
      show: true,
      items: [1],
      v: 1,
      $global: { label: "g2" },
    },
    {
      fail: true,
      msg: "c",
      show: true,
      items: [1, 2],
      v: 2,
      $global: { label: "g2" },
    },
  ],
};

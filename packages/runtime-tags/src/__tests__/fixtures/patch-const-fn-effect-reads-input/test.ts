import type { TestConfig } from "../../main.test";

// A `<script>` reading a `<const>` function: a patch changing what the function reads gives it a
// new identity and re-runs the script, and patching the same input leaves both alone.
export const config: TestConfig = {
  patches: true,
  // The log is client-effect state; the client render of the same steps decides.
  skip_fresh_render: true,
  steps: [{ x: "a" }, { x: "b" }, { x: "b" }, { x: "c" }],
};

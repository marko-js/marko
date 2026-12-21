import type { TestConfig } from "../../main.test";

// A `<script>` shows a `<const>` function chosen by `input.y`, which neither function reads, and logs
// whether it is new: a patch changing only `y` keeps the function (main makes it anew; identity isn't
// compared with its client render), one changing `x` or the choice makes it anew.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: 1, y: 1 },
    { x: 1, y: 2 },
    { x: 2, y: 2 },
    { x: 2, y: -1 },
  ],
};

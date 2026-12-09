import type { TestConfig } from "../../main.test";

// A `<script>` reading a `<const>` that chooses between two functions, which shows its value and
// logs whether it is new: a patch makes the chosen one anew, and re-runs the script, when its
// registration or a value its body reads changes, not on what only the other one reads (main does;
// identity isn't compared with its client render).
export const config: TestConfig = {
  patches: true,
  steps: [
    { flag: true, x: 1, y: 1 },
    { flag: true, x: 1, y: 2 },
    { flag: true, x: 2, y: 2 },
    { flag: false, x: 2, y: 2 },
    { flag: false, x: 3, y: 2 },
    { flag: false, x: 3, y: 3 },
  ],
};

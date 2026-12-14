import type { TestConfig } from "../../main.test";

// A method a dynamic tag takes beside a `y` it never reads, which the child shows and logs as new or
// not in a `<script>`: a patch makes it anew on `x`, which it reads, and keeps it on `y` (main makes
// it anew; identity isn't compared with its client render).
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: 1, y: 1, show: true },
    { x: 1, y: 2, show: true },
    { x: 2, y: 2, show: true },
    { x: 2, y: 2, show: true },
  ],
};

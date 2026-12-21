import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A patch creates an `<await>` whose `<try>` fails on the server: the `@catch` replaces that
// body before the promise settles, so only the catch's effects mount.
export const config: TestConfig = {
  skip_same_input: true, // Remounting the catch would run its effects again.
  patches: true,
  steps: () => [
    { show: false },
    { show: true, promise: resolveAfter("a") },
    wait,
  ],
};

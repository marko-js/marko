import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

// Both awaits settle in the same later flush. The second cancels the first's writes.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { first: Promise.resolve("a"), second: Promise.resolve("b") },
    navigate(() => ({
      first: resolveAfter("discarded", 1),
      second: rejectAfter(new Error("failed"), 1),
    })),
    navigate(() => ({
      first: resolveAfter("c", 1),
      second: resolveAfter("d", 2),
    })),
  ],
};

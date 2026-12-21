import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter, resolveAfter } from "../../utils/resolve";

export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { first: Promise.resolve("a"), second: Promise.resolve("b") },
    navigate(failInOneFlush),
    navigate(recoverInTwoFlushes),
  ],
};

// Both awaits settle in the same later flush. The second cancels the first's writes.
function failInOneFlush() {
  return {
    first: resolveAfter("discarded", 1),
    second: rejectAfter(new Error("failed"), 1),
  };
}

function recoverInTwoFlushes() {
  return {
    first: resolveAfter("c", 1),
    second: resolveAfter("d", 2),
  };
}

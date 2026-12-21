import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// A navigation after a failure can start another pending await.
export const config: TestConfig = {
  skip_csr: true, // A client update keeps the previous catch.
  patches: true,
  steps: () => [
    { promise: Promise.resolve(), detail: "a" },
    navigate(() => ({ promise: Promise.reject(new Error("x")), detail: "b" })),
    navigate(pending),
  ],
};

function pending() {
  return { promise: resolveAfter(2), detail: "c" };
}

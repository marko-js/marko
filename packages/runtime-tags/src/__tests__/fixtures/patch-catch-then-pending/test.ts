import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// A navigation after a failure can start another pending await.
export const config: TestConfig = {
  patches: "POST",
  steps: () => [
    { promise: Promise.resolve(), detail: "a" },
    navigate(() => ({ promise: Promise.reject(new Error("x")), detail: "b" })),
    navigate(pending),
  ],
};

function pending() {
  return { promise: resolveAfter(2), detail: "c" };
}

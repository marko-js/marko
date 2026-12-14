import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// A caught boundary followed by a flush whose await is still pending: that
// flush carries the body, which the caught try leaves. The promise starts with its step.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve(), detail: "a" },
    navigate(() => ({ promise: Promise.reject(new Error("x")), detail: "b" })),
    navigate(pending),
  ],
};

function pending() {
  return { promise: resolveAfter(2), detail: "c" };
}

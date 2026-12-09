import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// The document's await rejected into the `@catch`, which the reorder put in
// the body's place: patches rejecting again or resolving keep it.
export const config: TestConfig = {
  patches: true,
  // A caught `<try>` keeps its `@catch`, which a fresh render of a later
  // input lacks.
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.reject(new Error("a")) },
    navigate(() => ({ promise: Promise.reject(new Error("b")) })),
    { promise: Promise.resolve("hi") },
  ],
};

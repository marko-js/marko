import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A `@catch` reading a request value and none of its error: the first rejection
// creates it from its shell; a later one keeps it, updating the value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { promise: Promise.resolve("ok"), title: "first" },
    navigate(() => ({
      promise: Promise.reject(new Error("boom")),
      title: "second",
    })),
    navigate(() => ({
      promise: Promise.reject(new Error("bang")),
      title: "third",
    })),
  ],
};

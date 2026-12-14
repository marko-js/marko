import type { TestConfig } from "../../main.test";
import { navigate, rejectAfter } from "../../utils/resolve";

// A catch streamed after the document starts still requests its body.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { promise: rejectAfter(new Error("a")) },
    navigate(() => ({ promise: Promise.reject(new Error("b")) })),
    { promise: Promise.resolve("hi") },
  ],
};

import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A `@catch` the document renders after its owner flushed joins the owner's
// subscriber set, so a patch changing only the title reaches it.
const later = () =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("boom")), 5));
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { title: "first", promise: later() },
    wait,
    navigate(() => ({
      title: "second",
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};

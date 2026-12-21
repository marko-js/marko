import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A `@catch` the document renders after its owner flushed joins the owner's
// subscriber set, so a patch changing only the title reaches it.
const later = () =>
  new Promise((_, reject) => setTimeout(() => reject(new Error("boom")), 5));
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [
    { title: "first", promise: later() },
    wait,
    navigate(() => ({
      title: "second",
      promise: Promise.reject(new Error("boom")),
    })),
  ],
};

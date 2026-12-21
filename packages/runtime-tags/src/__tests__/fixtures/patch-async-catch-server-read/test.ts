import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A failure renders the catch with the server value from that response.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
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

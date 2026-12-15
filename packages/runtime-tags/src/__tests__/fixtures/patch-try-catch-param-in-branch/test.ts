import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

// A try with a parameterized catch inside a server-selected branch
// constructs on reveal: the catch body is a registered section, not a
// template cycle.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: () => [
    { show: false, promise: Promise.resolve(1), title: "a" },
    { show: true, promise: Promise.resolve(1), title: "b" },
    navigate(() => ({
      show: true,
      promise: Promise.reject(new Error("boom")),
      title: "c",
    })),
  ],
};

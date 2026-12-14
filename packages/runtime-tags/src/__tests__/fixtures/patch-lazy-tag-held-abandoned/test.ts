import type { TestConfig } from "../../main.test";
import { navigate, release, resolveAfter, wait } from "../../utils/resolve";

// A flush held for a lazy module is abandoned with its response: when the module
// lands nothing of it applies or reports, and the next response applies.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  hold_load: ["child"],
  steps: () => [
    { show: false, label: "a", later: Promise.resolve("a") },
    navigate(
      () => ({ show: true, label: "b", later: resolveAfter("b", 2) }),
      () => "abandon",
    ),
    release,
    wait,
    { show: true, label: "c", later: Promise.resolve("c") },
  ],
};

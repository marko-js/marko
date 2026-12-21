import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The client value settles first. Its body can still throw when it arrives.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: () => [
    { show: false, promise: Promise.resolve("ready") },
    clear,
    wait,
    navigate(() => ({ show: true, promise: resolveAfter("result") })),
    wait,
  ],
};

function clear(document: Document) {
  document.querySelector("button")!.click();
}

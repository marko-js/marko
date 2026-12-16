import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: true, promise: resolveAfter("value") },
    increment,
    flush,
    wait,
    increment,
  ],
};

function increment(document: Document) {
  document.querySelector("button")!.click();
}

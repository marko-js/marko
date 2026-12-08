import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// Card's optimized id is `b`, the name of the native tag it swaps with.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [{ p: resolveAfter("a", 1) }, flush, wait, click, click],
};

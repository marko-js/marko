import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// Nothing changed before the awaited caller arrives, so it renders nothing.
export const config: TestConfig = {
  steps: [{}, flush, wait, click],
  equivalent: false,
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

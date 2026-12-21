import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A patch reaching an `<await>` body the document still streams, with a `<let>` from its
// value picking between string `<const>`s.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { show: false, start: resolveAfter(true, 2) },
    { show: true, start: resolveAfter(true, 2) },
    wait,
    flush,
    click,
  ],
};

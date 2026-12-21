import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A patch reaching an `<await>` body the document still streams, holding
// `patch-created-let-seeded-value-beside-alias` with the `<let>` from its value.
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

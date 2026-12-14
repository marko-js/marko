import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A patch reaching an `<await>` body the document still streams, whose `<let>` from its
// value, destructured into `<const>`s, derives a pick that joins a server value.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    { show: false, a: "A", o: resolveAfter({ k: "k", v: true }, 2) },
    { show: true, a: "A", o: resolveAfter({ k: "k", v: true }, 2) },
    wait,
    flush,
    click,
  ],
};

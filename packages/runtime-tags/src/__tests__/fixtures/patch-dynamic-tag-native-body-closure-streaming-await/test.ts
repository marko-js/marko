import type { TestConfig } from "../../main.test";
import { flush, resolveAfter, wait } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// A native dynamic tag's body in an `<await>` body the document still streams renders content that
// reads its closure after a patch.
export const config: TestConfig = {
  patches: true,
  patch_while_streaming: true,
  steps: () => [
    {
      $global: { data: { filters: { on: false } } },
      promise: resolveAfter(1, 2),
    },
    {
      $global: { data: { filters: { on: true } } },
      promise: resolveAfter(1, 2),
    },
    wait,
    flush,
    click,
  ],
};

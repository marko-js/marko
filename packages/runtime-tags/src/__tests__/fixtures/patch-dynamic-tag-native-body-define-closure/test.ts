import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// A `<define>` passed as content renders under a native dynamic tag's body and reads its closure after a patch.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false } } } },
    navigate(() => ({ $global: { data: { filters: { on: true } } } })),
    click,
  ],
};

import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// Content under a native dynamic tag's body reads its closure after a second patch.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false } } } },
    navigate(() => ({ $global: { data: { filters: { on: true } } } })),
    navigate(() => ({ $global: { data: { filters: { on: false } } } })),
    click,
  ],
};

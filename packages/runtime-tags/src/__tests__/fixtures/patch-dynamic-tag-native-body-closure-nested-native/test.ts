import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// Content two native dynamic tags' bodies down reads its closure after a patch pairs both bodies.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false } } } },
    navigate(() => ({ $global: { data: { filters: { on: true } } } })),
    click,
  ],
};

import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// Content handed to a `<define>` body called below its section reads its closure after a
// patch pairs the body.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: true, n: 1 } } } },
    navigate(() => ({ $global: { data: { filters: { on: true, n: 2 } } } })),
    click,
  ],
};

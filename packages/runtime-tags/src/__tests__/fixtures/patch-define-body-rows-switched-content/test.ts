import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("i")!.click();
// A `<define>` body in a row, linked to its owner by the document, renders content a patch
// switches: the new content reads its closure.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false, b: false } } } },
    navigate(() => ({ $global: { data: { filters: { on: true, b: true } } } })),
    click,
  ],
};

import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// Content relayed through a custom tag's `<${input.content}/>`, owned two tags up, reads its closure after a patch.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { filters: { on: false } } } },
    navigate(() => ({ $global: { data: { filters: { on: true } } } })),
    click,
  ],
};

import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// Both templates render the definition directly. The page needs no bind feature.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { on: false, label: "a" } } },
    navigate(() => ({ $global: { data: { on: true, label: "b" } } })),
    click,
  ],
};

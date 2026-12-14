import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

const click = (document: Document) => document.querySelector("button")!.click();
// One template forwards to a native tag. Switching in either direction must keep the binding.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { $global: { data: { on: false, label: "a" } } },
    navigate(() => ({ $global: { data: { on: true, label: "b" } } })),
    click,
    navigate(() => ({ $global: { data: { on: true, as: true, label: "c" } } })),
    click,
    navigate(() => ({
      $global: { data: { on: true, as: false, label: "d" } },
    })),
    click,
  ],
};

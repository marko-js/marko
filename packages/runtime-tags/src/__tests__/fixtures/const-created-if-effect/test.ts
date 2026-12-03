import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<const>` of input in an `<if>` that input shows, read beside state and by
// an effect, which runs on creation and when the `<const>` changes.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    clickOpen,
    wait,
    { show: true, label: "b" },
    wait,
    clickOpen,
    wait,
    { show: true, label: "c" },
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

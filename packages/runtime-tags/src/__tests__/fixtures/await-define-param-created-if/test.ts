import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of a `<define>` param its call passes from state, in an `<if>`
// that input shows.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    clickOpen,
    wait,
    wait,
    { show: true, label: "b" },
    wait,
    wait,
    clickOpen,
    wait,
    wait,
    { show: true, label: "c" },
    wait,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

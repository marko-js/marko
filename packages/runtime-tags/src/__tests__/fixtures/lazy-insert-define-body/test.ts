import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Input shows a `<define>` body holding a lazy child, and a click shows another
// call of it; both render once the module loads, and the first one's counts.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    { show: true, label: "b" },
    clickOpen,
    wait,
    wait,
    clickChild,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLElement>("button.open")!.click();
}

function clickChild(document: Document) {
  document.querySelector<HTMLElement>("button.child")?.click();
}

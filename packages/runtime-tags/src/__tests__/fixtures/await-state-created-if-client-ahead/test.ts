import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` of state, in an `<if>` that input shows after clicks change that
// state: its body holds a lazy child and an effect.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    clickOpen,
    clickOpen,
    wait,
    { show: true, label: "b" },
    wait,
    wait,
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

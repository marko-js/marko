import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Input shows the `<if>` holding the `<await>` while a click's promise is
// pending; the body holds another `<await>` of input.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { show: false, label: "a" },
    clickOpen,
    wait,
    { show: true, label: "b" },
    wait,
    clickSettle,
    wait,
    { show: true, label: "c" },
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A click leaves the `<let>`'s promise pending through later inputs, then
// settles it; the body holds an `<await>` of a promise made from input.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { label: "a" },
    clickOpen,
    wait,
    { label: "b" },
    wait,
    { label: "c" },
    wait,
    clickSettle,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

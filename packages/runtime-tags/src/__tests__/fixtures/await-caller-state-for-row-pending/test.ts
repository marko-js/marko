import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// Each loop row holds the `<await>` while a click's promise is pending, through
// an input change.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { items: ["r"], label: "a" },
    clickOpen,
    wait,
    { items: ["r"], label: "b" },
    wait,
    clickSettle,
    wait,
    { items: ["r"], label: "c" },
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

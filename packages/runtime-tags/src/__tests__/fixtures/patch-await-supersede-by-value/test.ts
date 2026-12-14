import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// The patch delivers the body while the client still waits. The replaced
// promise must leave 111 in the body when it resolves to 42.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { show: false, promise: Promise.resolve(0) },
    clickOpen,
    wait,
    navigate(() => ({ show: true, promise: resolveAfter(0) })),
    wait,
    clickReplace,
    wait,
    clickSettle,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickReplace(document: Document) {
  document.querySelector<HTMLButtonElement>("button.replace")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

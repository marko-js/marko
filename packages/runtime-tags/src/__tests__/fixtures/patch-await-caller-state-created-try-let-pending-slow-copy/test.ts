import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A later flush creates a body whose `<try>` holds a `<let>` of the body's value, which the
// client's promise, pending since before that flush, settles after it.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(slowCopy),
    wait,
    clickSettle,
    wait,
    clickM,
    wait,
  ],
};

function slowCopy() {
  return { show: true, promise: resolveAfter("SECRET_server") };
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}

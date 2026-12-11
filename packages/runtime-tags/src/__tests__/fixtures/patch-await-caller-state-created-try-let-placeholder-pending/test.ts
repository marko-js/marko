import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<try>` in a body the flush creates under a `@placeholder` holds a `<let>` of the body's
// value, which the client's promise, pending as that flush applies, settles later.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, promise: Promise.resolve("SECRET_server") },
    wait,
    clickSettle,
    wait,
    clickM,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<try>`'s entry creates an `<if>` in a body the flush creates, the client's promise
// pending: the `<if>`'s `<let>` takes the body's value as that promise settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, flag: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, flag: true, promise: Promise.resolve("SECRET_server") },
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

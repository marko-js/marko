import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<try>` in a body the flush creates holds a `<let>` the patch fills, and the client's
// promise settles in a later run: the `<let>` keeps its fill.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, start: 1, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, start: 2, promise: Promise.resolve("SECRET_server") },
    wait,
    clickSettle,
    wait,
    clickInc,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

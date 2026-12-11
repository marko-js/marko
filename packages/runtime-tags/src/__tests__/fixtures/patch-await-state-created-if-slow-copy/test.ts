import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// An `<if>` the flush creates holds an `<await>` of state, whose body holds a `<let>` of a
// server value, and the client settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, start: 1, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickInc,
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, start: 2, promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

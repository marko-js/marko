import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates names a dynamic tag by a `<let>` of a server param, and the
// client settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, tag: "i", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickEm,
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, tag: "b", promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickEm(document: Document) {
  document.querySelector<HTMLButtonElement>("button.em")!.click();
}

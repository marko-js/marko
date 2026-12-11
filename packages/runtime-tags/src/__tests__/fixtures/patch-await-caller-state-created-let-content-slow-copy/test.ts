import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates holds content its caller passes in a `<let>`, and the client
// settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickHide,
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickHide(document: Document) {
  document.querySelector<HTMLButtonElement>("button.hide")!.click();
}

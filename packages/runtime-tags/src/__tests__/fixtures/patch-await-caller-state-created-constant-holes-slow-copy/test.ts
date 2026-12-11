import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates renders constants its caller passes, as text and as an attribute,
// and the client settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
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

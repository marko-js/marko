import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body the flush creates renders a server param mixed with one its caller passes state
// for, and the client settles the body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickQ,
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return { show: true, label: "b", promise: resolveAfter("SECRET_server") };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

function clickQ(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}

import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// A body a flush creates as its promise settles holds an `<await>` of its caller's state,
// and the client settles that body before the server's copy renders it in a later flush.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    {
      show: false,
      inner: Promise.resolve("a"),
      promise: Promise.resolve("outer"),
    },
    wait,
    navigate(slowCopy),
    wait,
    clickSwap,
    wait,
  ],
};

function slowCopy() {
  return {
    show: true,
    inner: resolveAfter("SECRET_server", 2),
    promise: resolveAfter("outer", 1),
  };
}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

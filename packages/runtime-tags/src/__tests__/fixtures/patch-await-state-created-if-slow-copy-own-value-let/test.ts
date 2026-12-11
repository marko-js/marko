import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// As `…-own-value-closure`, the body holding a `<let>` of a constant, whose initial value the
// patch fills: the client settles the value first, so the body waits for that fill.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    navigate(slowCopy),
    wait,
    clickQ,
    wait,
  ],
};

function slowCopy() {
  return { show: true, promise: resolveAfter("SECRET_server") };
}

function clickQ(document: Document) {
  document.querySelector<HTMLButtonElement>("button.q")!.click();
}

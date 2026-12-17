import type { TestConfig } from "../../main.test";
import { flush, flushRAF, named, wait } from "../../utils/resolve";

const click = (document: Document) =>
  document.querySelector<HTMLButtonElement>("button")!.click();

// A client rejection destroys the placeholder once. The late server
// body must leave the catch in place.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, flushRAF, click, wait, flush, flush, named(assertCatchPreserved)],
};

function assertCatchPreserved(document: Document) {
  if (
    document.querySelector("b")?.textContent !== "nope" ||
    (document.defaultView as any).M?._?.m
  )
    throw new Error(
      "The cancelled body replaced its catch or stopped the final walk",
    );
}

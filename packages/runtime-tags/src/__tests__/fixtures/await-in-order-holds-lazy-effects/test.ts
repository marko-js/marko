import type { TestConfig } from "../../main.test";
import { flush, flushRAF, named, wait } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")?.click();
}

function assertResumeReleased(document: Document) {
  if ((document.defaultView as any).M?._?.m)
    throw new Error("The lazy channel did not release its resume state");
}

// Resume leaves the lazy child inert until the in-order await completes.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    {},
    flushRAF,
    click,
    flush,
    wait,
    flushRAF,
    named(assertResumeReleased),
    click,
    flushRAF,
  ],
};

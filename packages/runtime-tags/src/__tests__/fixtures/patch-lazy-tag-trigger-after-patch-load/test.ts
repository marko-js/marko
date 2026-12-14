import type { TestConfig } from "../../main.test";
import { release, wait } from "../../utils/resolve";

const clickBody = (document: Document) => {
  document.body.click();
};

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// The document's trigger fires, but its loader script lands only after a patch
// loaded the module itself: the page is ready once, from whichever lands first.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  hold_load: [".marko.load.mjs"],
  steps: [
    { label: "a" },
    clickBody,
    { label: "b" },
    wait,
    release,
    wait,
    click,
  ],
};

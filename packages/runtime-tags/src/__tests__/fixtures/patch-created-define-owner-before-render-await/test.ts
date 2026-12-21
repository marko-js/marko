import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<define>` body in a created `<await>`, whose shell names only its script, gets its
// owner before the `<if>` created in it renders another body's closure argument.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    {},
    { promise: Promise.resolve("a") },
    wait,
    rename,
    { promise: Promise.resolve("b") },
    wait,
    increment,
    {},
    { promise: Promise.resolve("c") },
    wait,
    rename,
  ],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>("button.rename")!.click();
}

function increment(document: Document) {
  for (const button of document.querySelectorAll<HTMLButtonElement>(
    "button.inc",
  )) {
    button.click();
  }
}

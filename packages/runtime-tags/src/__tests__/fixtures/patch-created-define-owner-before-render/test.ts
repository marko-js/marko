import type { TestConfig } from "../../main.test";

// A created `<define>` body whose shell names only its script gets its owner before
// the `<if>` created in it renders the recursive call's closure argument.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { error: "x" },
    rename,
    { error: "y" },
    increment,
    {},
    { error: "x" },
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

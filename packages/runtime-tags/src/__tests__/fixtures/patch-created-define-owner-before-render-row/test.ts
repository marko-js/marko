import type { TestConfig } from "../../main.test";

// Created rows' `<define>` bodies, whose shell names only their script, get their owner
// before the `<if>` created in each renders the closure.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [] },
    { rows: [1, 2] },
    rename,
    { rows: [1, 2, 3] },
    increment,
    { rows: [] },
    { rows: [1] },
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

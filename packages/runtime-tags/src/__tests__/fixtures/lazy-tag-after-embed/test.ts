import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")!.click();
}

function assertButtonResumed(document: Document) {
  if (document.querySelector("button")!.textContent !== "1")
    throw new Error("The nested lazy button never resumed");
}

export const config: TestConfig = {
  skip_csr: true,
  steps: [{}, click, named(assertButtonResumed)],
  load_order: [
    "parent.marko.load.mjs",
    "child.marko.load.mjs",
    "template.marko.page.mjs",
  ],
};

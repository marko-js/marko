import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// The template a patch picks returns the content, and the page gives it to a tag that keeps it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    { on: true, note: "c" },
    open,
  ],
};

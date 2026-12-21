import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// The template a patch picks keeps the content in the part it renders once a promise settles.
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

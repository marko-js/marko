import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// The template a patch picks keeps content after it puts other content on an element.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, note: "a", title: "1" },
    { on: true, note: "b", title: "2" },
    { on: true, note: "c", title: "3" },
    open,
  ],
};

import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// What the template a patch picks throws hands its content to the page's own `@catch`.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  same_input_divergence: "A patch replaces the caught content.",
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    { on: true, note: "c" },
    open,
  ],
};

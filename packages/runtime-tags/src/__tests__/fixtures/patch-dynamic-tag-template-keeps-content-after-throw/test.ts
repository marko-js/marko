import type { TestConfig } from "../../main.test";

function open(document: Document) {
  document.querySelector("button")!.click();
}

// The template a patch picks keeps content after other content it was given throws.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  same_input_divergence: "A patch replaces the caught content.",
  steps: [
    { on: false, broken: "SECRET_a", kept: "a" },
    { on: true, broken: "SECRET_b", kept: "b" },
    { on: true, broken: "SECRET_c", kept: "c" },
    open,
  ],
};

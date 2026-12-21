import type { TestConfig } from "../../main.test";

function dismiss(document: Document) {
  document.querySelector("button")!.click();
}

// The template a patch picks holds the content in its own state, so client code renders it.
export const config: TestConfig = {
  patches: true,
  equivalent: false,
  steps: [
    { on: false, note: "a" },
    { on: true, note: "b" },
    { on: true, note: "c" },
    dismiss,
  ],
};

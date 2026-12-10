import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A promise of a `<let>` that reads no input: a pattern over its value is still one over a
// value the body may lack.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: [
    { label: "L" },
    wait,
    { label: "M" },
    wait,
    clickSwap,
    wait,
    { label: "N" },
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

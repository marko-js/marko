import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A body whose server copy settles late: its attributes, markup, comment and style read only
// params, which the body writes once the copy settles.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "L", color: "red" },
    wait,
    { promise: resolveAfter("c"), label: "M", color: "blue" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

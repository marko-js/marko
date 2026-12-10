import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A body whose server copy settles late: a `<try>` with only a `@placeholder` reads a param,
// which the settled body writes.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "L" },
    wait,
    { promise: resolveAfter("c"), label: "M" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A created body whose server copy settles late: a handler reading nothing is attached and a
// static attribute is markup, so the settled copy writes neither.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: resolveAfter("c") },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A created body whose copy settles late: an effect reading the value and a param the patch
// writes mounts, and re-runs as the param changes, by the settled body's entries.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), label: "L" },
    wait,
    { show: true, promise: resolveAfter("c"), label: "L" },
    wait,
    { show: true, promise: resolveAfter("c"), label: "M" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

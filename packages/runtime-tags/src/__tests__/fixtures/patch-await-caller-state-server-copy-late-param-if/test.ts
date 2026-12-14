import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A created body whose copy settles late: an `<if>` reading the value and a param the patch
// writes renders on the client, named by the entries the settled body writes.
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

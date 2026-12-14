import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// The server's copy settles late, and the body's attributes and text read only its value:
// the patch awaits the copy and writes none of them, as the client renders them.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { label: "a", promise: Promise.resolve("a") },
    wait,
    { label: "b", promise: resolveAfter("c") },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

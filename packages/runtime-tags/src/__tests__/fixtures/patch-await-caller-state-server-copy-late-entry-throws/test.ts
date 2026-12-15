import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A body whose server copy settles late: its `<try>`'s hole throws as the settled body writes
// it, and the try writes its catch, as the client's render shows.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  skip_documents: true,
  steps: () => [
    { promise: Promise.resolve("a"), json: '{"v":1}', label: "L" },
    wait,
    { promise: resolveAfter("c"), json: "bad", label: "M" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

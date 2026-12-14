import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// A dynamic tag's name, or a `<const>` naming it, picked by a value the client settles: a
// patch picks none, so the lazy template the server's copy would pick is never waited for.
export const config: TestConfig = {
  patches: true,
  skip_documents: true,
  steps: () => [
    { promise: Promise.resolve(1), label: "L" },
    wait,
    { promise: resolveAfter(0), label: "M" },
    wait,
    clickSwap,
    wait,
    { promise: resolveAfter(0), label: "N" },
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

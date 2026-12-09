import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A paired body: an effect in a `<try>` reading a param re-runs as the param
// changes, by the entry its settled copy writes.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { promise: Promise.resolve("a"), label: "L" },
    wait,
    { promise: Promise.resolve("b"), label: "L" },
    wait,
    { promise: Promise.resolve("b"), label: "M" },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

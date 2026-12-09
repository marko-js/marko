import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A paired body: a hole in a `<try>` reading the value and a param re-renders as
// the param changes, by the entry its settled copy writes.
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

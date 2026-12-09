import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A body the flush creates for a server hole holds a `<let>` whose initial value reads a
// `<let>` set from the value and holds a function reading it: the patch seeds neither.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    { show: true, label: "b", promise: Promise.resolve("SECRET_blue") },
    wait,
    clickSwap,
    wait,
  ],
};

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

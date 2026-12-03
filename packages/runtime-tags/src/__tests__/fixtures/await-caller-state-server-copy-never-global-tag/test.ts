import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const flag = { $global: { flag: true, serializedGlobals: ["flag"] } };

// Input shows the body with a promise that never settles, which the `<let>`
// ignores; the value and `$global` name a dynamic tag.
export const config: TestConfig = {
  equivalent: false,
  steps: () => [
    { show: false, promise: Promise.resolve("a"), ...flag },
    wait,
    { show: true, promise: new Promise(never), ...flag },
    wait,
    clickSwap,
    wait,
  ],
};

function never() {}

function clickSwap(document: Document) {
  document.querySelector<HTMLButtonElement>("button.swap")!.click();
}

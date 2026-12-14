import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A `<const>` from a caller's state names a dynamic tag and a hole reads it: the name reads
// none where the client renders it, the `<const>` stays its value, and the hole computes on it.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { n: 1, title: "a" },
    wait,
    clickInc,
    { n: 4, title: "b" },
    wait,
  ],
};

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

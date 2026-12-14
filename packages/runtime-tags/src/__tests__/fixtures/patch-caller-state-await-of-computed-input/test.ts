import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A child computes a promise from a param its caller passes state for, reaching a grandchild's
// `<await>`: the server awaits its copy as a document does, and the body computes on it.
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

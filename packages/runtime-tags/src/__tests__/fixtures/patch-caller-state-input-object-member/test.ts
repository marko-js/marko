import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A child builds an object input from a param its caller passes state for, reaching a
// grandchild's member chain: the server computes it on its copy as a document does.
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

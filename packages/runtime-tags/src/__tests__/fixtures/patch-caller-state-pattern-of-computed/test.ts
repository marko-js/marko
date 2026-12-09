import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A pattern takes apart an object a caller's state computes, naming a dynamic tag with one
// part: the pattern takes it apart as a document does, and the name picks no lazy template.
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

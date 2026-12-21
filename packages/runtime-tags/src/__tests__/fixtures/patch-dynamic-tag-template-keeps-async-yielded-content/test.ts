import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// The patch sends the content once it settles, and what the content reads follows it.
export const config: TestConfig = {
  patches: true,
  steps: [
    {},
    { keep: true, yielded: "yielded", later: "later" },
    wait,
    click,
    wait,
  ],
};

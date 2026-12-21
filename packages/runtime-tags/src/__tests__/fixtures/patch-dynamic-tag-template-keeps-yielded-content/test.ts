import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// What a generator yields is known only as it is sent, so what the content reads follows:
// a title that never changes, and a note still to come.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    {},
    { keep: true, note: resolveAfter("b", 1) },
    wait,
    click,
    wait,
  ],
};

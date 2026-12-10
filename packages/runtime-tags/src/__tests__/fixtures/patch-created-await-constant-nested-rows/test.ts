import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// Constant promises nested in the loop rows of a server-chosen `<if>`: a patch
// creating the branch builds and settles each body, and one pairing it leaves
// them, the click's state included.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    wait,
    flush,
    click,
    { show: true },
    wait,
    flush,
  ],
};

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("button")!.click();
}

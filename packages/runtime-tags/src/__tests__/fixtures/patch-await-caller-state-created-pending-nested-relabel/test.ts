import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A nested `<await>` of a plain `<let>` sits in a created body the client's value holds
// detached; a second patch changes what both bodies' `<let>`s read before that value settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      show: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    navigate(() => ({
      show: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    clickInc,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>("button.inc")!.click();
}

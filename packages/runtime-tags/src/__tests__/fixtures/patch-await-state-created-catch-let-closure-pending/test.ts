import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// As `patch-await-state-created-catch-let-closure`, the client's promise pending across the
// patch, so the body renders as it settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { fail: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      fail: true,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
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

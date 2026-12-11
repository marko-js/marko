import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// As `patch-await-state-caught-catch-let-closure-later-patch`, with a `<let>` its change handler
// controls: it follows the later patch's label as it first renders.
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
    navigate(() => ({
      fail: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
    clickSettle,
    wait,
    clickEdit,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}
function clickEdit(document: Document) {
  document.querySelector<HTMLButtonElement>("button.edit")!.click();
}

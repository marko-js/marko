import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// As `patch-await-caller-state-created-pending-relabel-let`, the `<await>` reading the
// template's own state in the `<if>` a flush creates: the client settles it, and the `<let>`
// starts from the latest label.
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

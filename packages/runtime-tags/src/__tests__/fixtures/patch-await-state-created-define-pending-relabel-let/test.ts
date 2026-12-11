import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// As `patch-await-state-created-pending-relabel-let`, the `<await>` in a `<define>` body
// the created `<if>` calls, whose scope that `<if>`'s shell composes.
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

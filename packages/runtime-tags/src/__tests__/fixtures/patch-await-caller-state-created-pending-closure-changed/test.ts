import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A created body the client's value holds detached reads `c` from its caller; a click outside
// the body changes `c` before the value settles.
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
    clickBump,
    wait,
    clickSettle,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickBump(document: Document) {
  document.querySelector<HTMLButtonElement>("button.bump")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

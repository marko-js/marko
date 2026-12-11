import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// A second patch changes what a `<let>` in a created body reads while the client's value
// holds the body detached: the `<let>` starts from the latest, as a client render's does.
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

import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// An `<await>` body in a created `@catch` renders the label its patch changed, so its effect runs
// once; another `@catch` a later patch creates renders that patch's, so once too.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { failA: false, failB: false, label: "a", promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    navigate(() => ({
      failA: true,
      failB: false,
      label: "L",
      promise: Promise.resolve("SECRET_b"),
    })),
    wait,
    clickSettle,
    wait,
    navigate(() => ({
      failA: true,
      failB: true,
      label: "M",
      promise: Promise.resolve("SECRET_c"),
    })),
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}
function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

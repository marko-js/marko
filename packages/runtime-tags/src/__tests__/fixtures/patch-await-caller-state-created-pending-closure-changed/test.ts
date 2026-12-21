import type { TestConfig } from "../../main.test";
import { navigate, wait } from "../../utils/resolve";

// Change the caller before the await settles, then again after the local value is set.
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
      promise: Promise.resolve("server"),
    })),
    wait,
    clickBump,
    wait,
    clickSettle,
    wait,
    clickBump,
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

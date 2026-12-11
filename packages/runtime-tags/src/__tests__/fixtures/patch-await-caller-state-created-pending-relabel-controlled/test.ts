import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// A second patch changes what a created body's controls show while the client's value holds
// the body detached: they show the latest once it settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, label: "a", on: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, label: "L", on: false, promise: Promise.resolve("SECRET_b") },
    wait,
    { show: true, label: "M", on: true, promise: Promise.resolve("SECRET_c") },
    wait,
    clickSettle,
    wait,
    named(function controls(document: Document) {
      console.log(
        "CONTROLS " +
          document.querySelector<HTMLInputElement>("input.v")!.value +
          " " +
          document.querySelector<HTMLInputElement>("input.c")!.checked,
      );
    }),
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A later patch adds a row inside a body an earlier flush created, while the client's promise
// still holds the body detached: each row's `<let>` takes the body's value as it settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, items: ["a"], promise: Promise.resolve("v") },
    wait,
    clickOpen,
    wait,
    { show: true, items: ["a"], promise: Promise.resolve("SECRET_first") },
    wait,
    {
      show: true,
      items: ["a", "b"],
      promise: Promise.resolve("SECRET_second"),
    },
    wait,
    clickSettle,
    wait,
    clickM,
    wait,
  ],
};

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}

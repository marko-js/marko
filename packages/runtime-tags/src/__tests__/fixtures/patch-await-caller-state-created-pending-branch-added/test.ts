import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// A later patch creates an `<if>` inside a body an earlier flush created, while the client's
// promise still holds the body detached: its `<let>` takes the body's value as it settles.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, flag: false, promise: Promise.resolve("a") },
    wait,
    clickOpen,
    wait,
    { show: true, flag: false, promise: Promise.resolve("SECRET_first") },
    wait,
    { show: true, flag: true, promise: Promise.resolve("SECRET_second") },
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

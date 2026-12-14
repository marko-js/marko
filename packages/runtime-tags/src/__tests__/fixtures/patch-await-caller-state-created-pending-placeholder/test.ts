import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter, wait } from "../../utils/resolve";

// While the body lacks its setup, keep the placeholder even if the client
// settles. A new client value can still supersede the one that settled.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, flag: true, promise: "first" },
    wait,
    navigate(copy, () => "abandon"),
    wait,
    clickOpen,
    wait,
    navigate(copy),
    wait,
    clickSettle,
    wait,
    clickM,
    wait,
    clickOpen,
    wait,
    { show: true, flag: false, promise: Promise.resolve("SECRET_hide") },
    wait,
    { show: true, flag: true, promise: Promise.resolve("SECRET_show") },
    wait,
    clickSettle,
    wait,
    clickM,
    wait,
  ],
};

function copy() {
  return { show: true, flag: true, promise: resolveAfter("SECRET_server") };
}

function clickOpen(document: Document) {
  document.querySelector<HTMLButtonElement>("button.open")!.click();
}

function clickSettle(document: Document) {
  document.querySelector<HTMLButtonElement>("button.settle")!.click();
}

function clickM(document: Document) {
  document.querySelector<HTMLButtonElement>("button.m")!.click();
}

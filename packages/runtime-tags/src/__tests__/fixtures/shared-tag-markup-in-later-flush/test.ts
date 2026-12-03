import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// The toasts first render in content that streams in later, then lose it.
export const config: TestConfig = {
  steps: [{}, flush, wait, clickA, toggle, showOther, clickB],
  equivalent: false,
};

function clickA(document: Document) {
  document.querySelector<HTMLButtonElement>(".a")!.click();
}

function clickB(document: Document) {
  document.querySelector<HTMLButtonElement>(".b")!.click();
}

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}

function showOther(document: Document) {
  document.querySelector<HTMLButtonElement>(".other")!.click();
}

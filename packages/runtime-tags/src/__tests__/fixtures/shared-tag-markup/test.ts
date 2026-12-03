import type { TestConfig } from "../../main.test";

// The caller that rendered the toasts is removed, and they keep working.
export const config: TestConfig = {
  steps: [{}, clickA, toggle, clickB, toggle, clickA],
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

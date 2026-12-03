import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// The toasts' markup streams in after the element a branch resumes by.
export const config: TestConfig = {
  steps: [{}, flush, wait, clickA, toggle, clickRow, remove, clickRow, toggle],
  equivalent: false,
};

function clickA(document: Document) {
  document.querySelector<HTMLButtonElement>(".a")!.click();
}

function clickRow(document: Document) {
  document.querySelector<HTMLButtonElement>("[class^=row]")!.click();
}

function toggle(document: Document) {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
}

function remove(document: Document) {
  document.querySelector<HTMLButtonElement>(".remove")!.click();
}

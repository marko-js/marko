import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, increment, remove, increment, add, increment],
};

function increment(document: Document) {
  document.querySelector<HTMLButtonElement>("div button")!.click();
}

function remove(document: Document) {
  document.querySelector<HTMLButtonElement>(".remove")!.click();
}

function add(document: Document) {
  document.querySelector<HTMLButtonElement>(".add")!.click();
}

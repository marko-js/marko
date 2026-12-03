import type { TestConfig } from "../../main.test";

export const config: TestConfig = {
  steps: [{}, clickA, clickB],
};

function clickA(document: Document) {
  document.querySelector<HTMLButtonElement>(".a")!.click();
}

function clickB(document: Document) {
  document.querySelector<HTMLButtonElement>(".b")!.click();
}

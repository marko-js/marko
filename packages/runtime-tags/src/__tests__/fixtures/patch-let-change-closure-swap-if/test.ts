import type { TestConfig } from "../../main.test";

// A controlled `<let>` in a branch a patch creates follows its change handler's
// closure after the client swaps it.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, clickMode, clickInc],
};

function clickMode(document: Document) {
  document.querySelector<HTMLButtonElement>(".mode")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}

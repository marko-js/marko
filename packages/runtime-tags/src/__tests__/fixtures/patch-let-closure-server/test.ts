import type { TestConfig } from "../../main.test";

// A controlled `<let>` over a server value, in a branch a patch creates inside content,
// whose change handler is a client closure: its fill sets it once, before insertion.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, start: 0 },
    { show: true, start: 0 },
    clickMode,
    clickInc,
  ],
};

function clickMode(document: Document) {
  document.querySelector<HTMLButtonElement>(".mode")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}

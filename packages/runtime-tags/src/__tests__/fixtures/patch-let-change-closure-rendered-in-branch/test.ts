import type { TestConfig } from "../../main.test";

// A controlled `<let>` a patch creates, whose change handler's closure the branch
// also renders: the closure's setup takes the handler and leaves the filled value.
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

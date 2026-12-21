import type { TestConfig } from "../../main.test";

// A controlled `<let>` a patch creates while its client-state change handler is unset:
// the closure's setup passes no handler and leaves the filled value, which the
// handler, once set, takes over.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, clickOn, clickInc],
};

function clickOn(document: Document) {
  document.querySelector<HTMLButtonElement>(".on")!.click();
}

function clickInc(document: Document) {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
}

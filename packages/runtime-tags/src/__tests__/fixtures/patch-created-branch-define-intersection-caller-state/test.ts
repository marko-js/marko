import type { TestConfig } from "../../main.test";

// The `<const>`'s input comes from the caller's client state: the created body
// subscribes to it, so a client change re-renders the body.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false },
    { show: true },
    clickN,
    clickX,
    { show: true },
    clickX,
  ],
};

function clickN(document: Document) {
  document.querySelector<HTMLButtonElement>("button.n")!.click();
}

function clickX(document: Document) {
  document.querySelector<HTMLButtonElement>("button.x")!.click();
}

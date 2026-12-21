import type { TestConfig } from "../../main.test";

const log = (document: Document) => {
  for (const button of document.querySelectorAll<HTMLButtonElement>(".log")) {
    button.click();
  }
};

const bump = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".bump")!.click();
};

// The handler's condition reads `input.a` live beside its lazy read, so the read stays
// subscribed: a created body sets `input.a` up from a caller's client value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, a: "x", b: 1 },
    { show: true, a: "y", b: 2 },
    log,
    bump,
    log,
    { show: true, a: "z", b: 3 },
    log,
  ],
};

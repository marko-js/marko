import type { TestConfig } from "../../main.test";

const send = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// The child renders the content where the call's state selects and where the
// server does: a patch creates it at the second site.
export const config: TestConfig = {
  patches: true,
  steps: [{}, { open: true }, send, { open: false }, send, { open: true }],
};

import type { TestConfig } from "../../main.test";

const send = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` body renders the content, called where the call's state selects
// and where the server does: a patch creates it through the second call.
export const config: TestConfig = {
  patches: true,
  steps: [{}, { open: true }, send, { open: false }, send, { open: true }],
};

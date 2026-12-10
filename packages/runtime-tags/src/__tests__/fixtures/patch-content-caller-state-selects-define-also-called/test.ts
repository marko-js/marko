import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` body with params, passed beside state the call passes the selecting
// param, and called where the server selects: a patch creates it through the call.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    { label: "b", open: true },
    toggle,
    { label: "c", open: false },
    { label: "d", open: true },
  ],
};

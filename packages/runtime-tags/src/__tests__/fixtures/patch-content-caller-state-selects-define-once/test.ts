import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` body renders the content, called only where the call's state selects:
// the client renders it, so no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [
    { title: "a" },
    { title: "b", open: true },
    toggle,
    { title: "c", open: false },
    { title: "d", open: true },
    toggle,
    { title: "e", open: true },
  ],
};

import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` body passed as a value beside state the call passes the selecting param:
// the client renders it there, so no shell ships.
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

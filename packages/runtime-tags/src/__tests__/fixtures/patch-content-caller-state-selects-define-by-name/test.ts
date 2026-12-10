import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A `<define>` called where the call's state selects, and rendered by name where the
// server selects: a patch creates the content there.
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

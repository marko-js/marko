import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A wrapper forwards content and state for the param selecting where its child renders it:
// the client renders it, yet it keeps a shell, as its leaf sits past the wrapper's call.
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

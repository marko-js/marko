import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// A call in structure client state selects passes content its child renders where the
// server selects: the client renders the call, and so the content, so no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [
    { error: "a" },
    { error: undefined },
    { error: "b" },
    toggle,
    { error: "c" },
    toggle,
  ],
};

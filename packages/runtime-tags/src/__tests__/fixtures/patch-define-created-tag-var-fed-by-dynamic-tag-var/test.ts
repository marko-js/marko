import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<define>` body reading its owner returns the dynamic tag variable a created call
// passes it: the return precedes its wiring, and the call's tag variable still takes it.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, which: true, a: "a" },
    { show: true, which: true, a: "b" },
    inc,
    { show: true, which: false, a: "c" },
    { show: false, which: false, a: "d" },
    { show: true, which: false, a: "e" },
    inc,
  ],
};

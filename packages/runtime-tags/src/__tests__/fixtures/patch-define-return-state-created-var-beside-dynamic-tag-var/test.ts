import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A created scope wires a `<define>` call's tag variable beside a dynamic tag's, which its
// fill delivers: the dynamic tag names no wiring in that scope's setup.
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

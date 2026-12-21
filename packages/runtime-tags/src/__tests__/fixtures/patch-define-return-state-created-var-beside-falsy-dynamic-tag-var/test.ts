import type { TestConfig } from "../../main.test";

const n = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".n")!.click();
};
const c = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".c")!.click();
};

// A falsy dynamic tag with a variable renders no branch beside a wired `<define>` call in
// a created scope: it names no wiring, and the call's tag variable takes the owner state.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, tag: "div" },
    { show: true, tag: undefined },
    c,
    n,
    { show: true, tag: "span" },
    c,
    { show: false, tag: undefined },
    { show: true, tag: undefined },
    c,
  ],
};

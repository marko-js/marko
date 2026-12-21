import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A function reading client state, which its expression root then depends on: a patch
// neither binds it nor renders the child's hole that calls it, but re-runs the expression,
// and client code makes the function anew.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", x: 0 },
    click,
    { label: "a", x: 1 },
    { label: "b", x: 1 },
  ],
};

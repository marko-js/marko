import type { TestConfig } from "../../main.test";

const clickAll = (document: Document) => {
  document.querySelectorAll("button").forEach((button) => button.click());
};

// A created child's `<let>` starts from its params and another `<let>`: a param its
// caller's client code feeds arrives by that signal, a constant or server one by the
// patch's render, and either way the initial value is set once.
export const config: TestConfig = {
  patches: true,
  steps: [
    { more: [], x: 1 },
    { more: [{ id: "w" }], x: 2 },
    clickAll,
    { more: [{ id: "w" }, { id: "z" }], x: 3 },
    clickAll,
  ],
};

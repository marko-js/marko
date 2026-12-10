import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A caught `<try>` in a keyed `<for>` row: a patch changing the key creates the row's try anew
// from its shell and seeds, body or `@catch`; one keeping a caught row's key keeps its `@catch`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { pages: [{ key: 1, title: "a" }] },
    { pages: [{ key: 1, title: "b", fail: true }] },
    { pages: [{ key: 2, title: "d" }] },
    click,
    { pages: [{ key: 3, title: "e", fail: true }] },
    { pages: [{ key: 3, title: "f", fail: true }] },
    { pages: [{ key: 3, title: "g" }] },
  ],
};

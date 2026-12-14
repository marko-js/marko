import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A branch in a loop over an input picks by its row's key and a `<define>` param
// every call passes client state: the client renders it, whatever the collection.
export const config: TestConfig = {
  patches: true,
  steps: [{ items: ["a", "b"] }, click, { items: ["c", "d", "e"] }, click],
};

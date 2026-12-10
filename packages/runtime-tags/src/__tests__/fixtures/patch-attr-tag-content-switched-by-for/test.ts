import type { TestConfig } from "../../main.test";

// Attribute tags under `<for>` hand the child no content, then an item's: a patch
// creates the item's content from its shell.
export const config: TestConfig = {
  patches: true,
  steps: [{ list: [] }, { list: [1] }, { list: [2, 3] }],
};

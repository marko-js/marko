import type { TestConfig } from "../../main.test";

function check(document: Document) {
  document.querySelector<HTMLInputElement>(".checked")!.click();
}

// A patch moves two checkboxes' default, and each keeps what it shows: the one left
// alone stays unchecked, the one the user checked stays checked.
export const config: TestConfig = {
  patches: true,
  steps: [{ on: false }, check, { on: true }],
};

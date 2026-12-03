import type { TestConfig } from "../../main.test";

// A caller keeps the content its first key found; a new caller takes the new key's.
export const config: TestConfig = {
  steps: [{}, rename, show],
};

function rename(document: Document) {
  document.querySelector<HTMLButtonElement>(".rename")!.click();
}

function show(document: Document) {
  document.querySelector<HTMLButtonElement>(".show")!.click();
}

import type { TestConfig } from "../../main.test";

// A handler reading client state is no patch's to write, so the dynamic tag's
// render entry names only the members a patch writes.
export const config: TestConfig = {
  patches: true,
  steps: [{ after: " world" }, click, { after: " there" }, click],
};

function click(document: Document) {
  document.querySelector("div")!.click();
}

import type { TestConfig } from "../../main.test";

// Only the caller gates an initial value. A new global must neither reset
// the counter nor make the server call _patch_let again.
export const config: TestConfig = {
  patches: true,
  steps: [page(1), click, page(5), click],
};

function page(count: number) {
  return { $global: { data: { count }, serializedGlobals: ["data"] } };
}

function click(document: Document) {
  document.querySelector("button")!.click();
}

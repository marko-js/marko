import type { TestConfig } from "../../main.test";

// A client branch renders the returned content again after its global changed.
export const config: TestConfig = {
  patches: true,
  steps: [
    { $global: { x: 1, serializedGlobals: ["x"] } },
    toggle,
    { $global: { x: 2, serializedGlobals: ["x"] } },
    toggle,
    { $global: { x: 3, serializedGlobals: ["x"] } },
  ],
};

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

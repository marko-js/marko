import type { TestConfig } from "../../main.test";

// A `<define>` body's never-assigned `<let>` starts from the body's param, fed by client state,
// and its template's input: its seed gates on both groups, so a created scope computes its own.
export const config: TestConfig = {
  patches: true,
  steps: [
    { show: false, prefix: "a" },
    click,
    { show: true, prefix: "c" },
    { show: false, prefix: "c" },
    click,
    { show: true, prefix: "e" },
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

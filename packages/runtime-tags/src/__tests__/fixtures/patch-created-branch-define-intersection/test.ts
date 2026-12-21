import type { TestConfig } from "../../main.test";

// A `<define>` in a branch a patch creates renders a `<const>` of the branch with its
// call's client state: a later patch writes the `<const>` on the live branch and
// re-renders the body, and names no subscriber no client code notifies.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: "a", show: false },
    { x: "b", show: true },
    click,
    { x: "c", show: true },
  ],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

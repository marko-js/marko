import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// A `<define>` body declared in one called only under client state: the client renders
// both, and no flush creates either.
export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a" },
    toggle,
    { label: "b" },
    toggle,
    { label: "c" },
    toggle,
  ],
};

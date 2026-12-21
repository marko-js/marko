import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// What a `<define>` is given it may keep as a template does.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: true, note: "a" },
    { on: true, note: "b" },
    toggle,
    { on: true, note: "c" },
    { on: false, note: "d" },
  ],
};

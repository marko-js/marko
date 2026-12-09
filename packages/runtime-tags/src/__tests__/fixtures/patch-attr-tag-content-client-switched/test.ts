import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector("button")!.click();
};

// Attribute tags client state picks, or under a call in a branch it shows: the
// client renders the switch, so no patch creates the content and no shell ships.
export const config: TestConfig = {
  patches: true,
  steps: [
    { x: true, name: "a" },
    { x: false, name: "b" },
    toggle,
    { x: true, name: "c" },
    toggle,
    { x: false, name: "d" },
  ],
};

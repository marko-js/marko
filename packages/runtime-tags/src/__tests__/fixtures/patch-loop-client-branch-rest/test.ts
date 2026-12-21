import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Branches the client toggles take the row apart, each naming its rest the same: both are
// the row's own, so a patch writes them for a branch it cannot see, once each is declared.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a", x: 1 }] },
    { items: [{ id: "a", x: 1, y: 2 }] },
    toggle,
    {
      items: [
        { id: "a", z: 3 },
        { id: "b", w: 4 },
      ],
    },
    toggle,
  ],
};

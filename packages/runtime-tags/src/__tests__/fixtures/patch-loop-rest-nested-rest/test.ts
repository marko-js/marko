import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  for (const button of document.querySelectorAll("button")) button.click();
};

// A tag takes apart a member of the loop's own rest: its name, its rest and what is read
// through that rest exist only from the tag on. The second loop reads its rest by key alone.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: 1, data: { name: "a", x: 1, y: 1 } }] },
    { items: [{ id: 1, data: { name: "b", x: 2 } }] },
    toggle,
    {
      items: [
        { id: 1, data: { name: "c", x: 3, z: 3 } },
        { id: 2, data: { name: "d", x: 4 } },
      ],
    },
    toggle,
  ],
};

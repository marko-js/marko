import type { TestConfig } from "../../main.test";

const toggle = (document: Document) => {
  for (const button of document.querySelectorAll("button")) button.click();
};

// A loop's own rest is named as its row starts, and each name or rest a tag takes from
// it only from that tag on, in the row or in a branch the client toggles.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: 1, name: "a", x: 1, y: 1 }], pairs: [["f", 1, 2]] },
    { items: [{ id: 1, name: "b", x: 2, z: 2 }], pairs: [["g", 3, 4, 5]] },
    toggle,
    {
      items: [
        { id: 1, name: "c", x: 3, y: 3, z: 3 },
        { id: 2, name: "d", x: 4 },
      ],
      pairs: [["h", 6]],
    },
    toggle,
  ],
};

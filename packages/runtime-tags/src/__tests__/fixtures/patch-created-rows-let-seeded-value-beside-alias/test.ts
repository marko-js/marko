import type { TestConfig } from "../../main.test";

const click = (row: number) => (document: Document) => {
  document.querySelectorAll<HTMLButtonElement>("button")[row].click();
};

// Rows a patch creates beside one the document rendered, each as
// `patch-created-let-seeded-value-beside-alias`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a", start: true }] },
    {
      items: [
        { id: "a", start: true },
        { id: "b", start: true },
        { id: "c", start: false },
      ],
    },
    click(0),
    click(1),
    {
      items: [
        { id: "c", start: false },
        { id: "d", start: true },
      ],
    },
    click(1),
  ],
};

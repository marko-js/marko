import type { TestConfig } from "../../main.test";

const click = (row: number) => (document: Document) => {
  document.querySelectorAll<HTMLButtonElement>("button")[row].click();
};

// Rows a patch creates beside one the document rendered, each with a `<let>` from its item,
// destructured into `<const>`s, deriving a pick that joins a server value.
export const config: TestConfig = {
  patches: true,
  steps: [
    { rows: [{ id: "a", a: "A", o: { k: "k", v: true } }] },
    {
      rows: [
        { id: "a", a: "A", o: { k: "k", v: true } },
        { id: "b", a: "B", o: { k: "l", v: true } },
        { id: "c", a: "C", o: { k: "m", v: false } },
      ],
    },
    click(0),
    click(1),
    {
      rows: [
        { id: "a", a: "D", o: { k: "z", v: true } },
        { id: "b", a: "E", o: { k: "z", v: true } },
        { id: "c", a: "F", o: { k: "z", v: true } },
      ],
    },
    {
      rows: [
        { id: "c", a: "F", o: { k: "z", v: true } },
        { id: "d", a: "G", o: { k: "n", v: true } },
      ],
    },
    click(1),
  ],
};

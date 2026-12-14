import type { TestConfig } from "../../main.test";

const click = (selector: string, row: number) => (document: Document) =>
  document.querySelectorAll<HTMLButtonElement>(selector)[row].click();

// A row a patch creates binds its function to the row's path; its child keeps the function and
// calls it once a later patch moved the row, and the call reads the moved row.
export const config: TestConfig = {
  patches: true,
  steps: [
    { items: [{ id: "a", label: "A1" }] },
    {
      items: [
        { id: "a", label: "A2" },
        { id: "b", label: "B2" },
      ],
    },
    click(".hold", 1),
    {
      items: [
        { id: "b", label: "B3" },
        { id: "a", label: "A3" },
      ],
    },
    click(".call", 0),
  ],
};

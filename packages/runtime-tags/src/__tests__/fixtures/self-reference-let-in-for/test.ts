import type { TestConfig } from "../../main.test";

// A `<let>` per `<for>` row reading the row and a function reading itself, in
// rows the server renders and a row the client creates.
export const config: TestConfig = {
  steps: [
    {
      items: [
        { id: 1, v: "a" },
        { id: 2, v: "b" },
      ],
    },
    clickRow(1),
    add,
    clickRow(2),
  ],
};

function add(document: Document) {
  document.querySelector<HTMLButtonElement>(".add")!.click();
}

function clickRow(index: number) {
  return (document: Document) =>
    document.querySelectorAll<HTMLButtonElement>(".row")[index].click();
}

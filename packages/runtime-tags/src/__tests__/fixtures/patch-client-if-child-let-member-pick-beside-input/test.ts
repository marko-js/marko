import type { TestConfig } from "../../main.test";

const click = (selector: string) => (document: Document) => {
  document.querySelector<HTMLButtonElement>(selector)!.click();
};

// A child in an `<if>` client state toggles, whose `<let>` derives a pick through member
// reads that joins its `input.a`: the document's scope, then one the client creates.
export const config: TestConfig = {
  patches: true,
  steps: [
    { a: "A", o: { k: "k", v: true } },
    { a: "B", o: { k: "k", v: true } },
    click(".flip"),
    { a: "C", o: { k: "j", v: true } },
    click(".toggle"),
    click(".toggle"),
    { a: "D", o: { k: "l", v: true } },
    click(".flip"),
  ],
};

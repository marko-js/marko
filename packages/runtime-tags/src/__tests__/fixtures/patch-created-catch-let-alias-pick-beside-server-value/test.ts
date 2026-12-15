import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `@catch` a patch creates, whose `<let>` from input, destructured into `<const>`s,
// derives a pick that joins a server value.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { a: "A", o: { k: "k", v: true } },
    { error: new Error("SHOWN_x"), a: "A", o: { k: "k", v: true } },
    click,
    { error: new Error("SHOWN_y"), a: "B", o: { k: "j", v: true } },
  ],
};

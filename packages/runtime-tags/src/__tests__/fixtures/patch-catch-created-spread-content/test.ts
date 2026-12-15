import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// Content a spread renders in a `@catch` reading its error, reading none of it itself: the
// created catch renders it, kept current through later patches, throwing or not.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { fail: false, label: "a" },
    { fail: true, label: "b" },
    { fail: true, label: "c" },
    click,
    { fail: true, label: "e" },
    { fail: false, label: "d" },
  ],
};

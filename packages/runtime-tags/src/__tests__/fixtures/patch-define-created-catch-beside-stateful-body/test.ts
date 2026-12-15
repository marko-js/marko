import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `@catch` a patch creates calls, with a constant, a body another call renders stateful: the
// patch creates the call's branch from its shell, and later patches keep the `@catch`.
export const config: TestConfig = {
  patches: true,
  // A client update keeps the catch. Navigation remounts it or restores the body.
  skip_csr: true,
  steps: [
    { fail: false, label: "a" },
    { fail: true, label: "b" },
    click,
    { fail: true, label: "c" },
    { fail: true, label: "e" },
    { fail: false, label: "d" },
  ],
};

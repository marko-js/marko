import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A child a patch creates takes no seed for its whole `input` where only a part builds a
// function client code calls: the caller writes the parts, and no client code reads the whole.
export const config: TestConfig = {
  patches: true,
  steps: [
    { on: false, title: "a", upper: true },
    { on: true, title: "a", upper: true },
    click,
    { on: true, title: "b", upper: true },
    click,
    { on: true, title: "b", upper: false },
    { on: true, title: "c", upper: false },
  ],
};

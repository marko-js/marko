import type { TestConfig } from "../../main.test";

const inc = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".inc")!.click();
};

// A dynamic tag variable a `<define>` returns, the `<define>` rendering a child
// template: its shell, which the page's bundle registers, joins its setup at load.
export const config: TestConfig = {
  patches: true,
  steps: [
    { which: true, label: "a" },
    inc,
    { which: false, label: "b" },
    { which: true, label: "c" },
    { which: false, label: "d" },
  ],
};

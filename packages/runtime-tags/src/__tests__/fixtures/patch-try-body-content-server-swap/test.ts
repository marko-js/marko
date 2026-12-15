import type { TestConfig } from "../../main.test";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// The server swaps the content a `<try>` body renders, which a client throw renders in
// the `@catch`: that `@catch` is the page's, so the next patch rendering the body leaves it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { alt: false, label: "a" },
    { alt: true, label: "b" },
    click,
    { alt: false, label: "c" },
    click,
    { alt: true, label: "d" },
  ],
};

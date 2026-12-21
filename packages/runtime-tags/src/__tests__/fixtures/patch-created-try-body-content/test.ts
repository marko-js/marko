import type { TestConfig } from "../../main.test";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// A client error can recur after a patch swaps the content of a created try.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: true,
  steps: [
    { show: false, alt: false, label: "a" },
    { show: true, alt: true, label: "b" },
    { show: true, alt: false, label: "c" },
    click,
    { show: false, alt: true, label: "d" },
    { show: true, alt: true, label: "e" },
    click,
    { show: true, alt: false, label: "f" },
  ],
};

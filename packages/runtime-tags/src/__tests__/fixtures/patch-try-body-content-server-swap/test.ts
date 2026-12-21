import type { TestConfig } from "../../main.test";

const click = (d: Document) =>
  d.querySelector<HTMLButtonElement>("button")!.click();

// When the restored body throws again, the new catch renders the latest content.
export const config: TestConfig = {
  same_input_divergence: "A patch remounts the catch.",
  patches: "POST",
  steps: [
    { alt: false, label: "a" },
    { alt: true, label: "b" },
    click,
    { alt: false, label: "c" },
    click,
    { alt: true, label: "d" },
  ],
};

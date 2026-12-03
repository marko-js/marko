import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// The script reads two inputs, one of which a button reads beside state: it
// runs once per change of either input, and not on a click.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { label: "a", other: "x" },
    { label: "b", other: "x" },
    click,
    { label: "c", other: "y" },
    { label: "d", other: "y" },
  ],
};

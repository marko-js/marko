import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A click switches an `<await>` in content a child renders between two input
// values; its body reads the value through a `<const>`.
export const config: TestConfig = {
  equivalent: false,
  steps: [
    { first: "a1", second: "a2" },
    click,
    { first: "b1", second: "b2" },
    click,
  ],
};

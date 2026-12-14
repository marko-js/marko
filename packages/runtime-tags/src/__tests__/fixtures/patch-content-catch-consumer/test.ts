import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// Content a child renders in its `@catch`, read or not, follows the page's params through later
// patches, throwing or not, before and after a click, keeping the first throw's `@catch`.
export const config: TestConfig = {
  patches: true,
  steps: [
    { fail: false, label: "a" },
    { fail: true, label: "b" },
    { fail: true, label: "c" },
    click,
    { fail: true, label: "e" },
    { fail: false, label: "d" },
  ],
};

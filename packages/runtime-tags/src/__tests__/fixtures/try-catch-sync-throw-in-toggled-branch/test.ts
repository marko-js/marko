import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// A `<try>` whose body throws in the document shows its `@catch`, and again once
// the client hides and re-creates the branch around it.
export const config: TestConfig = {
  steps: [{ label: "a", fail: true }, click, click],
};

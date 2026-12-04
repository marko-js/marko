import type { TestConfig } from "../../main.test";

// A destructured tag variable whose default reads a sibling: that default is no
// part of the tag's input, so it follows the sibling.
export const config: TestConfig = {
  steps: [{}, click(".both"), click(".a")],
};

function click(selector: string) {
  return (document: Document) =>
    document.querySelector<HTMLButtonElement>(selector)!.click();
}

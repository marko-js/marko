import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

// An `<await>` counted by a `<try>` with no `@catch`, whose rejecting promise a
// click replaces while it is pending: the latest value renders, and nothing throws.
export const config: TestConfig = {
  // The server renders the first promise's rejection, which nothing catches.
  skip_ssr: true,
  steps: [{}, click, wait, wait],
};

function click(document: Document) {
  document.querySelector<HTMLElement>("button")!.click();
}

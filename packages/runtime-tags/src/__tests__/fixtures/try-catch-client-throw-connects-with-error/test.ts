import type { TestConfig } from "../../main.test";
import { connectedWithText, watchText } from "../../utils/watch-document";

// A `@catch` a client error shows enters the document with its error written, as a loop
// row enters with its item: no text of it changes once it is connected.
export const config: TestConfig = {
  steps: [{}, watchText, fail, connectedWithText("b", "boom")],
};

function fail(document: Document) {
  document.querySelector("button")!.click();
}

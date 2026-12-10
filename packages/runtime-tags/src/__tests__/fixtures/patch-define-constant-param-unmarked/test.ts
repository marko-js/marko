import type { TestConfig } from "../../main.test";

const toggle = (document: Document) =>
  document.querySelector("button")!.click();

// A `<define>` body's html, text and element under client state, which no patch fills,
// write no marker for a param every call passes as a constant.
export const config: TestConfig = {
  patches: true,
  steps: [{ x: 1 }, toggle, { x: 2 }, toggle, { x: 3 }],
};

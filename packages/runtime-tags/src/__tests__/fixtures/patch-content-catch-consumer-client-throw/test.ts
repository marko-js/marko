import type { TestConfig } from "../../main.test";

const click = (container: Document) => {
  container.querySelector("button")!.click();
};

// A client error renders content a child passes to its `@catch`, read or not, with the
// param a patch changed while the body rendered; that `@catch` is the page's, kept on patches.
export const config: TestConfig = {
  patches: "POST",
  steps: [{ label: "a" }, { label: "b" }, click, click, { label: "c" }],
};

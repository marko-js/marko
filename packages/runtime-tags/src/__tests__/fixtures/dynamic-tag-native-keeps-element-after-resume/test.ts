import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector("button")!.click();
};

// The server writes the tag no key; the first update still finds its element.
export const config: TestConfig = {
  steps: [{ tag: "b" }, click, click],
};

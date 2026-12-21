import type { TestConfig } from "../../main.test";

function toggle(document: Document) {
  document.querySelector("button")!.click();
}

// The tag passes the `<define>` its content, but the page's state decides when it shows.
export const config: TestConfig = {
  patches: true,
  steps: [{ note: "a" }, { note: "b" }, toggle, { note: "c" }, toggle],
};

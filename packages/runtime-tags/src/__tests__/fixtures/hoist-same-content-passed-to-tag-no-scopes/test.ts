import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.querySelector("button")!.click();
}

// Content passed to a tag that reads its element before declaring it renders
// with no scopes accessor, since nothing outside it reads into it.
export const config: TestConfig = {
  steps: [{ label: "a" }, click],
};

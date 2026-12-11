import type { TestConfig } from "../../main.test";

function click(document: Document) {
  document.getElementById("a")!.click();
}

export const config: TestConfig = {
  steps: [{ target: "#a", on: true, big: { payload: "large" } }, click, click],
};

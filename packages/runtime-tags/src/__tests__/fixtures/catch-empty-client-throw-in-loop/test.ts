import type { TestConfig } from "../../main.test";

// A nonempty catch in this bundle would enable the feature on its own.
export const config: TestConfig = {
  steps: [{ items: ["first", "middle", "last"] }, clickMiddle],
};

function clickMiddle(document: Document) {
  document.querySelectorAll("button")[1].click();
}

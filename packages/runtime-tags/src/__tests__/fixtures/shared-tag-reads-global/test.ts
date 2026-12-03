import type { TestConfig } from "../../main.test";

// Its content reads `$global` and module scope, the only values that reach it.
export const config: TestConfig = {
  steps: [{ $global: { locale: "de", serializedGlobals: ["locale"] } }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

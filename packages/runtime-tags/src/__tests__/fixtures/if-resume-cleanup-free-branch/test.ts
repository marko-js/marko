import type { TestConfig } from "../../main.test";
import { named } from "../../utils/resolve";

function n(document: Document) {
  document.querySelector<HTMLButtonElement>("#n")!.click();
}

function assertResumeReleased(document: Document) {
  // The render's callback would keep the removed leaf alive through its scope id.
  if ((document.defaultView as any).M?._?.m)
    throw new Error("Completed render still holds resume state");
}

function o(document: Document) {
  document.querySelector<HTMLButtonElement>("#o")!.click();
}

export const config: TestConfig = {
  steps: [{}, n, named(assertResumeReleased), o, n],
};

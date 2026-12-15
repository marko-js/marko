import type { TestConfig } from "../../main.test";
import { keepsText, sent, type } from "../patch-form-plain-message-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// A form opened on click also keeps its draft across a patch without a submission.
export const config: TestConfig = {
  patches: true,
  steps: [{ messages: [] }, open, type, sent, keepsText],
};

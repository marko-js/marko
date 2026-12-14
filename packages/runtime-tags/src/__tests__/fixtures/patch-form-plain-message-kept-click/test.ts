import type { TestConfig } from "../../main.test";
import { keepsText, sent, type } from "../patch-form-plain-message-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same message box, rendered by the client once a click opens it, keeps the sent text too.
export const config: TestConfig = {
  patches: true,
  steps: [{ messages: [] }, open, type, sent, keepsText],
};

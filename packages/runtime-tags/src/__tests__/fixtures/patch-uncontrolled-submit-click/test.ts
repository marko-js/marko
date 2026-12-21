import type { TestConfig } from "../../main.test";
import { save, showsUpdate, update } from "../patch-uncontrolled-submit/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same button, rendered by the client once a click opens it, follows its label too.
export const config: TestConfig = {
  patches: true,
  steps: [save, open, update, showsUpdate],
};

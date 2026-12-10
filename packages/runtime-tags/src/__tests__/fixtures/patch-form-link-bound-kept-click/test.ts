import type { TestConfig } from "../../main.test";
import { first, keepsState, linked } from "../patch-form-link-bound-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same form, rendered by the client once a click opens it, does the same on a link.
export const config: TestConfig = {
  patches: true,
  steps: [first, open, linked, keepsState],
};

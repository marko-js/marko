import type { TestConfig } from "../../main.test";
import { keepsShown, saved } from "../patch-form-plain-untouched-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same field, rendered by the client once a click opens it, keeps what it shows too.
export const config: TestConfig = {
  patches: true,
  steps: [{ post: { title: "Post 1" } }, open, saved, keepsShown],
};

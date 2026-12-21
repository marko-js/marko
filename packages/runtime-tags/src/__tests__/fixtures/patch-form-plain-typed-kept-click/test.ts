import type { TestConfig } from "../../main.test";
import { keepsTyped, saved, type } from "../patch-form-plain-typed-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same field, rendered by the client once a click opens it, keeps the text too.
export const config: TestConfig = {
  patches: true,
  steps: [{ post: { title: "Post 1" } }, open, type, saved, keepsTyped],
};

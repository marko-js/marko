import type { TestConfig } from "../../main.test";
import { keepsState, saved, type } from "../patch-form-bound-edit-kept/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same edit form, rendered by the client once a click opens it, keeps the edit too.
export const config: TestConfig = {
  patches: true,
  steps: [{ post: { title: "Post 1" } }, open, type, saved, keepsState],
};

import type { TestConfig } from "../../main.test";
import {
  cleared,
  first,
  moved,
  showsCleared,
  showsMoved,
} from "../patch-uncontrolled-hidden/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same field, rendered by the client once a click opens it, writes its attribute too.
export const config: TestConfig = {
  patches: true,
  steps: [first, open, moved, showsMoved, cleared, showsCleared],
};

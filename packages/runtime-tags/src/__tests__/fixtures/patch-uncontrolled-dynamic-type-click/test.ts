import type { TestConfig } from "../../main.test";
import {
  showsCleared,
  showsCrossed,
  showsMoved,
  steps,
} from "../patch-uncontrolled-dynamic-type/test";

function open(document: Document) {
  document.querySelector<HTMLButtonElement>(".open")!.click();
}

// The same field, rendered by the client once a click opens it, writes its attribute too.
export const config: TestConfig = {
  patches: true,
  steps: [
    steps.hidden,
    open,
    steps.moved,
    showsMoved,
    steps.cleared,
    showsCleared,
    steps.text,
    steps.crossed,
    showsCrossed,
  ],
};

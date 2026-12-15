import type { TestConfig } from "../../main.test";
import { resolveAfter, wait } from "../../utils/resolve";

// The next flush reuses the first flush's handler. Calling it from the
// second button must still reach the updated title in the page scope.
export const config: TestConfig = {
  patches: true,
  steps: () => [
    { title: "a", one: Promise.resolve(1), two: Promise.resolve(2) },
    { title: "b", one: Promise.resolve(1), two: resolveAfter(2, 10) },
    wait,
    (document: Document) => {
      document.querySelector<HTMLButtonElement>("#two")!.click();
    },
  ],
};

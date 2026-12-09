import type { TestConfig } from "../../main.test";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};

// Each row a patch creates builds its `<try>` from the row's shell, `@placeholder` and
// no `@catch`, so a client throw in its body reaches the outer `@catch`.
export const config: TestConfig = {
  patches: true,
  steps: [{ items: [] }, { items: ["a", "b"] }, click],
};

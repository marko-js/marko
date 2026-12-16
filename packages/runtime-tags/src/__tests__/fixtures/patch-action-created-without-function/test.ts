import type { TestConfig } from "../../main.test";

// An action with no function, in a branch a patch creates: the patch binds its callable,
// whose registration links the bind patcher, as a function's would.
export const config: TestConfig = {
  patches: true,
  steps: [{ show: false }, { show: true }, click],
};

function click(document: Document) {
  document.querySelector("button")!.click();
}

import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

const click = (document: Document) => {
  document.querySelector<HTMLButtonElement>("button")!.click();
};
const step = (n: number) => ({
  n: 1,
  $global: { n, serializedGlobals: ["n"] },
});

// An `<await>` whose promise reads `$global` changes in every patch, so its
// body renders whatever it writes: no `_await` mode skips its copy.
export const config: TestConfig = {
  patches: true,
  steps: [step(1), wait, flush, click, step(2), wait, flush],
};

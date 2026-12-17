import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// The later main-flow instance reads the reordered instance's shared object.
export const config: TestConfig = {
  steps: [{}, flush, flush, wait, clickReordered, clickStreamed, wait],
  equivalent: false,
};

function clickReordered(document: Document) {
  document.querySelector<HTMLButtonElement>(".reordered")!.click();
}

function clickStreamed(document: Document) {
  document.querySelector<HTMLButtonElement>(".streamed")!.click();
}

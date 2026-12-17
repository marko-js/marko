import type { TestConfig } from "../../main.test";
import { flush, wait } from "../../utils/resolve";

// Fail the load before either stream settles. The inner catch must leave
// the outer placeholder pending, while the local catch replaces its own.
export const config: TestConfig = {
  steps: [{}, show, wait, flush, wait],
  skip_csr: true,
};

function show(document: Document) {
  document.querySelector("button")!.click();
}

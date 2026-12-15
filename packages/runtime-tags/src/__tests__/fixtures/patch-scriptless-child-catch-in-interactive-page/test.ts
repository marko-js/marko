import type { TestConfig } from "../../main.test";
import { navigate } from "../../utils/resolve";

function click(document: Document) {
  document.querySelector<HTMLButtonElement>("#inc")!.click();
}

// A scriptless child's `@catch` on a page with client work: the page links
// the child's module, so its catch content resumes and the client renders it.
export const config: TestConfig = {
  patches: true,
  same_input_divergence: "A repeated failure remounts the catch.",
  steps: [
    { promise: Promise.resolve("ok") },
    navigate(() => ({ promise: Promise.reject(new Error("boom")) })),
    click,
  ],
};

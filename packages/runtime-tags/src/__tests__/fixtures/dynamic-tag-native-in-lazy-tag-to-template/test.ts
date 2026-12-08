import type { TestConfig } from "../../main.test";
import { wait } from "../../utils/resolve";

const load = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".load")!.click();
};
const toggle = (document: Document) => {
  document.querySelector<HTMLButtonElement>(".toggle")!.click();
};

// Card's optimized id is `a`, the native tag's name. The eager `<if>` resumes
// branches, so the tag's visit runs before the ready stream brings its scope.
export const config: TestConfig = {
  equivalent: false,
  steps: [{}, load, wait, toggle, toggle],
};

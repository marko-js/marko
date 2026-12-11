import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

const afterFirst = named(function afterFirst() {});
// A form submit whose patch creates a server `<if>` holding a server-filled `<await>`, which
// settles in a later flush: the form resets once that flush applied its body.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [
    { show: false, main: "m1", thread: Promise.resolve("r1") },
    navigate(
      () => ({ show: true, main: "m2", thread: resolveAfter("r2") }),
      afterFirst,
      (document: Document) =>
        document
          .querySelector<HTMLFormElement>(`[action="/main"]`)!
          .requestSubmit(),
    ),
    named(function showsBody(document: Document) {
      assert.equal(document.querySelector("p")?.textContent, "r2");
    }),
  ],
};

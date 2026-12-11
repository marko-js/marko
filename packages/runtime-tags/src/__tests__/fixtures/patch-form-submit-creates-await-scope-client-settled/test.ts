import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter } from "../../utils/resolve";

const afterFirst = named(function afterFirst() {});
// As `patch-form-submit-creates-await-scope`, with an `<await>` of the page's own state beside it,
// which links the created client-settled body's feature: the filled body is still created at its
// pending entry, where the form's reset looks for it.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [
    {
      show: false,
      main: "m1",
      thread: Promise.resolve("r1"),
      promise: Promise.resolve("own"),
    },
    navigate(
      () => ({
        show: true,
        main: "m2",
        thread: resolveAfter("r2"),
        promise: Promise.resolve("SECRET_copy"),
      }),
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

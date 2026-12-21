import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { navigate, resolveAfter } from "../../utils/resolve";

// A form submission creates an await whose body needs setup. Until the
// second flush brings that body, it cannot contain the submitted form.
export const config: TestConfig = {
  patches: true,
  skip_csr: true,
  steps: () => [
    { text: "before" },
    navigate(
      () => ({ text: "after", created: resolveAfter("ready") }),
      (document) =>
        assert.equal(document.querySelector("input")!.value, "after"),
      (document) => {
        document.querySelector("input")!.value = "typed";
        document.querySelector("form")!.requestSubmit();
      },
    ),
  ],
};

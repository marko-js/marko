import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, navigate, resolveAfter, wait } from "../../utils/resolve";

export const config: TestConfig = {
  patches: true,
  steps: [
    { label: "a", pending: "done" },
    navigate(() => ({ label: "b", pending: resolveAfter("done") })),
    wait,
    named(checkLabel),
    navigate(
      () => ({ label: "c", pending: resolveAfter("done") }),
      () => "supersede",
    ),
    navigate(() => ({ label: "c", pending: resolveAfter("done") })),
    wait,
    named(checkLabel),
    navigate(
      () => ({ label: "d", pending: resolveAfter("done") }),
      () => "abandon",
    ),
    { label: "d", pending: "done" },
    named(checkLabel),
    { label: "d", pending: "done" },
  ],
};

function checkLabel(document: Document) {
  assert.equal(
    document.querySelector("output")!.textContent,
    document.querySelector("p")!.textContent,
  );
}

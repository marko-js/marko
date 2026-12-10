import assert from "node:assert";

import type { TestConfig } from "../../main.test";
import { named, release, wait } from "../../utils/resolve";
const shows = (want: string) =>
  named(function assertText(document: Document) {
    const got = [...document.querySelectorAll("span")]
      .map((el) => el.textContent)
      .join(";");
    assert.equal(got, want);
  });
// Content in client state's `<if>`, passed to a held `load: "render"` child, resumes after a
// patch changed the server value it reads, and shows the patched value.
export const config: TestConfig = {
  patches: true,
  hold_load: ["child"],
  skip_fresh_render: true,
  skip_csr: true,
  steps: [{ label: "a" }, { label: "b" }, release, wait, shows("b")],
};

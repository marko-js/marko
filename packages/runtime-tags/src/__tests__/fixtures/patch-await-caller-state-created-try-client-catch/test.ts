import assert from "node:assert/strict";

import type { TestConfig } from "../../main.test";
import { named, wait } from "../../utils/resolve";

// A created body the client's own value settles holds a `<try>` whose content throws on the
// client only: the `@catch` shows, and the try's `<script>` never mounts.
export const config: TestConfig = {
  patches: true,
  skip_fresh_render: true,
  steps: () => [
    { show: false, promise: Promise.resolve("a") },
    wait,
    { show: true, promise: Promise.resolve("SECRET_server") },
    wait,
    named(function neverMounted(document: Document) {
      assert.equal(
        document.querySelector("i")?.textContent,
        "caught client only",
      );
      assert.equal(document.querySelector("button.inc")?.textContent, "a");
      assert.equal(document.querySelector("output")?.textContent, "");
    }),
  ],
};

import * as assert from "assert/strict";
import path from "path";

import { relativePath } from "../translator/util/relative-path";

// What `path.relative` gives, always starting with `./` or `../`.
function expected(from: string, to: string) {
  const relative = path.posix.relative(path.posix.dirname(from), to);
  return relative.startsWith(".") ? relative : `./${relative}`;
}

describe("runtime-tags/relative path", () => {
  it("matches path.relative from a file's directory", () => {
    for (const [from, to] of [
      ["/app/page.marko", "/app/child.marko"],
      ["/app/page.marko", "/app/tags/child.marko"],
      ["/app/src/page.marko", "/app/lib/child.marko"],
      ["/app/src/a/b/page.marko", "/app/lib/child.marko"],
      ["/app/src/page.marko", "/app/node_modules/ui-lib/badge.marko"],
      ["/app/node_modules/ui-lib/badge.marko", "/app/src/page.marko"],
      // A directory whose name starts as the other's does is not shared.
      ["/app/bc/page.marko", "/app/b/child.marko"],
      ["/app/b/page.marko", "/app/bc/child.marko"],
      ["/page.marko", "/child.marko"],
      ["/page.marko", "/a/child.marko"],
      ["/a/page.marko", "/child.marko"],
    ]) {
      assert.equal(
        relativePath(from, to),
        expected(from, to),
        `${from} → ${to}`,
      );
    }
  });
});

import * as assert from "assert/strict";
import path from "path";

import { getVirtualPath } from "@marko/compiler/internal/translator";

import { sibling } from "../translator/util/relative-path";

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
        getVirtualPath(from, to),
        expected(from, to),
        `${from} → ${to}`,
      );
    }
  });

  it("matches path.win32.relative on Windows, the drive letter in any case", () => {
    for (const [from, to, relative] of [
      [
        "C:\\app\\page.marko",
        "C:\\app\\tags\\child.marko",
        "./tags/child.marko",
      ],
      [
        "C:\\app\\src\\page.marko",
        "C:\\app\\lib\\child.marko",
        "../lib/child.marko",
      ],
      [
        "C:\\app\\page.marko",
        "D:\\lib\\child.marko?marko-virtual=.css",
        "D:/lib/child.marko?marko-virtual=.css",
      ],
      // A drive letter in another case names the same drive.
      [
        "c:\\app\\src\\page.marko",
        "C:\\app\\lib\\child.marko",
        "../lib/child.marko",
      ],
      ["C:\\app\\page.marko", "c:\\app\\child.marko", "./child.marko"],
      [
        "\\\\server\\share\\a\\page.marko",
        "\\\\server\\share\\b\\child.marko",
        "../b/child.marko",
      ],
    ]) {
      assert.equal(getVirtualPath(from, to), relative, `${from} → ${to}`);
    }
  });

  it("names the file a relative path ends in, as a sibling", () => {
    assert.equal(
      sibling("../node_modules/ui-lib/badge.marko"),
      "./badge.marko",
    );
    assert.equal(sibling("./child.marko"), "./child.marko");
  });
});

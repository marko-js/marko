import assert from "assert/strict";
import fs from "node:fs";
import path from "node:path";

import shim, * as named from "@marko/compiler/internal/path";

const packages = path.join(import.meta.dirname, "../..");
const paths = [
  "",
  "/",
  ".",
  "..",
  "./",
  "../",
  "a",
  "a/",
  "/a",
  "/a/",
  "/a/b",
  "/a//b",
  "a/./b",
  "a/../b",
  "../../a/b",
  "/a/../..",
  "a/..",
  "a/../",
  "/x/.rc",
  "a.js",
  "a.b.js",
  "a.",
  "...",
  "/a/b.c/d",
  "/app/tags/x/index.marko",
];

describe("compiler/internal/path", () => {
  it("gives what Node's POSIX path does", () => {
    for (const a of paths) {
      for (const name of ["isAbsolute", "dirname", "basename", "extname"]) {
        assert.equal(shim[name](a), path.posix[name](a), `${name}(${a})`);
      }
      assert.equal(shim.basename(a, ".js"), path.posix.basename(a, ".js"));
      for (const b of paths) {
        assert.equal(
          shim.join(a, b),
          path.posix.join(a, b),
          `join(${a}, ${b})`,
        );
        if (path.posix.isAbsolute(a)) {
          const resolved = path.posix.resolve(a, b);
          assert.equal(shim.resolve(a, b), resolved, `resolve(${a}, ${b})`);
          assert.equal(
            shim.relative(a, resolved),
            path.posix.relative(a, resolved),
            `relative(${a}, ${resolved})`,
          );
        }
      }
    }
    assert.equal(shim.sep, "/");
    // There is no working directory to resolve against in a browser.
    assert.equal(shim.resolve("a", "../b"), "/b");
  });

  it("gives what the compiler and its translators read of path", () => {
    const members = new Set(Object.keys(path));
    const read = new Map();
    const visit = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const file = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          if (entry.name !== "__tests__") visit(file);
          continue;
        }
        if (!/\.[cm]?[jt]s$/.test(entry.name)) continue;
        const code = fs.readFileSync(file, "utf8");
        for (const [, named, binding] of code.matchAll(
          /import (?:\{([^}]*)\}|(?:\* as )?([\w$]+)) from "(?:node:)?path"/g,
        )) {
          const names = named
            ? named.split(",").map((s) => s.trim().split(/\s+as\s+/)[0])
            : [
                ...code.matchAll(
                  new RegExp(`(?<![\\w$.])${binding}\\.([\\w$]+)`, "g"),
                ),
              ].map(([, member]) => member);
          for (const name of names) {
            if (members.has(name))
              read.set(name, path.relative(packages, file));
          }
        }
      }
    };
    visit(path.join(packages, "compiler/src"));
    visit(path.join(packages, "runtime-tags/src/translator"));
    visit(path.join(packages, "runtime-class/src/translator"));

    assert.ok(read.has("relative"));
    for (const [name, file] of read) {
      assert.ok(name in shim, `${file} reads path.${name}`);
      assert.equal(named[name], shim[name], `named export ${name}`);
    }
  });
});

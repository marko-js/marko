import assert from "assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { loadModule, resolveModule } from "@marko/compiler/internal/translator";

describe("babel-utils/modules", () => {
  it("resolves and loads a module as Node's require does from a directory", () => {
    const dir = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "marko-modules-")),
    );
    try {
      fs.writeFileSync(path.join(dir, "package.json"), '{"type":"commonjs"}');
      fs.mkdirSync(path.join(dir, "lib"));
      fs.writeFileSync(path.join(dir, "lib/answer.js"), "module.exports = 42;");
      assert.equal(
        resolveModule("./lib/answer", dir),
        path.join(dir, "lib/answer.js"),
      );
      assert.equal(loadModule("./lib/answer", dir), 42);
      assert.equal(resolveModule("./lib/missing", dir), undefined);
      assert.throws(() => loadModule("./lib/missing", dir), /Cannot find/);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

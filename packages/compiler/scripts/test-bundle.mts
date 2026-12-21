import assert from "node:assert/strict";
import { execFileSync, execSync } from "node:child_process";
import fs from "node:fs";
import { createRequire, isBuiltin } from "node:module";
import path from "node:path";
import { after, test } from "node:test";

import { build } from "rolldown";

import overrideFile from "../../../scripts/pkg-override.js";
import pkg from "../package.json" with { type: "json" };

// Keep the checkout's source exports intact. The staged package finds the
// same installed dependencies, but only contains files we ship.
const cwd = fs.mkdtempSync(path.resolve("node_modules/.compiler-"));
after(() => fs.rmSync(cwd, { recursive: true, force: true }));
for (const file of ["package.json", ...pkg.files]) {
  fs.cpSync(file, path.join(cwd, file), { recursive: true });
}
const manifest = path.join(cwd, "package.json");
overrideFile(manifest);
overrideFile(path.join(cwd, "internal/babel/package.json"));
const require = createRequire(manifest);

test("published export targets exist", () => {
  // A missing types target can silently fall back to the JS entry's sibling declaration.
  const { exports } = require(manifest) as typeof pkg;
  for (const entry of Object.values(exports)) {
    for (const target of typeof entry === "string"
      ? [entry]
      : Object.values(entry)) {
      if (!target.includes("*")) fs.accessSync(path.join(cwd, target));
    }
  }
});

test("the published core and project declarations work together", () => {
  fs.writeFileSync(
    path.join(cwd, "consumer.ts"),
    `import { Compiler } from "@marko/compiler/core";
import { Project } from "@marko/compiler/project";
const project = new Project({});
const knownTemplates = ["page.marko"] as const;
const compiler = new Compiler(project, { optimize: { knownTemplates } });
compiler.project.invalidate("page.marko");
// @ts-expect-error Invalidation belongs to the project.
compiler.invalidate("page.marko");
`,
  );
  execSync("tsc --ignoreConfig --noEmit consumer.ts", {
    cwd,
    stdio: "inherit",
  });
});

test("import and require share a project within one compiler installation", () => {
  fs.writeFileSync(
    path.join(cwd, "consumer.mjs"),
    `import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { Compiler } from "@marko/compiler/core";
import { Project } from "@marko/compiler/project";
const require = createRequire(import.meta.url);
assert.equal(require("@marko/compiler/core").Compiler, Compiler);
assert.equal(require("@marko/compiler/project").Project, Project);
const project = new Project({ translator: { translate: {}, taglibs: [], tagDiscoveryDirs: [] } });
assert.equal(new Compiler(project).project, project);
`,
  );
  execSync("node consumer.mjs", { cwd, stdio: "inherit" });
  const { Compiler } = require("@marko/compiler/core");
  const other = createRequire(import.meta.url)("../dist/project.js");
  const project = new other.Project({
    translator: { translate: {}, taglibs: [], tagDiscoveryDirs: [] },
  });
  assert.throws(() => new Compiler(project), /same copy/);
});

test("project and core ignore the legacy process configuration", () => {
  execFileSync(
    process.execPath,
    [
      "-e",
      "require('@marko/compiler/project'); require('@marko/compiler/core')",
    ],
    {
      cwd,
      stdio: "inherit",
      env: { ...process.env, MARKO_CONFIG: "invalid JSON" },
    },
  );
});

test("a browser can bundle the legacy compiler without aliases", () =>
  bundle(["@marko/compiler"]));

test("project lookups need no Babel", () =>
  bundle(
    ["@marko/compiler/project"],
    (id) =>
      id.startsWith("@marko/compiler/internal/babel") ||
      id.startsWith("@babel/"),
  ));

test("core and translator helpers need no legacy compiler", () =>
  bundle(
    [
      "@marko/compiler/core",
      "@marko/compiler/types",
      "@marko/compiler/babel-utils",
      "@marko/compiler/internal/translator",
    ],
    (id) =>
      id === "@marko/compiler" ||
      id === "@marko/compiler/internal/babel/legacy" ||
      id === "@babel/core",
  ));

test("both builds of the parser and visitor need no Node builtins", () =>
  bundle(
    [
      "dist/babel.js",
      "dist/babel-parser.js",
      "dist/babel.web.js",
      "dist/babel-parser.web.js",
    ],
    isBuiltin,
  ));

async function bundle(input: string[], forbidden?: (id: string) => boolean) {
  await build({
    cwd,
    input,
    write: false,
    platform: "browser",
    external(id, importer) {
      if (forbidden?.(id)) throw new Error(`${importer} imports ${id}`);
      return false;
    },
    onLog(level, log, logDefault) {
      logDefault(log.code === "UNRESOLVED_IMPORT" ? "error" : level, log);
    },
  });
}

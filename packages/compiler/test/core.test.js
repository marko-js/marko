import assert from "assert/strict";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";
import { runInNewContext } from "node:vm";

import { compileSync, taglib } from "@marko/compiler";
import {
  diagnosticDeprecate,
  diagnosticError,
  getFile,
  getTagDefForTagName,
  loadFileForImport,
  resolveTagImport,
} from "@marko/compiler/babel-utils";
import {
  CompileError,
  Compiler,
  isVirtualFile,
  resolveVirtualFile,
  forEachDependency,
} from "@marko/compiler/core";
import { traverse } from "@marko/compiler/internal/babel";
import {
  addFileDependency,
  createFileState,
  getAnalyzedFiles,
  getOutputOptions,
} from "@marko/compiler/internal/translator";
import { getInstallStatePaths, Project } from "@marko/compiler/project";
import * as translator from "@marko/runtime-tags/translator";

import { projects } from "../src/util/project-config";
import { Hash } from "../src/util/quick-hash";

const classRequire = createRequire(
  new URL("../../runtime-class/package.json", import.meta.url),
);
const classTranslator = classRequire("marko/translator");

const filename = path.join(import.meta.dirname, "core.marko");
const counter = `<let/count=0/>\n<button onClick() { count++ }>\${count}</button>\n`;
const styled = `<style>\n  .a { color: red }\n</style>\n<div class="a"/>\n`;
const lazy = `import Child from "./child.marko" with { load: "render" }\n<Child/>\n`;
const runtime = "asset-runtime";
const noBabel = {
  babelrc: false,
  configFile: false,
  browserslistConfigFile: false,
};

// What `@marko/compiler` compiles the same template to, as integrations configure it.
const legacy = (src, file, config) =>
  compileSync(src, file, {
    translator,
    cache: new Map(),
    writeVersionComment: false,
    babelConfig: noBabel,
    // As core imports an extracted file: its template, with the rest of its name as a query.
    resolveVirtualDependency: (_from, { virtualPath }) =>
      virtualPath.replace(/(\.marko)(\.[^/]+)$/, "$1?marko-virtual=$2"),
    ...config,
  });
const legacyLinked = { linkAssets: { runtime, onAsset() {} } };

// An install as a host reports one, by its lockfile: in effect before the promise settles.
const reinstall = (project) => void project.invalidate("package-lock.json");
// The file of the tag a template finds, as a bundler resolves an import of `<name>`.
const tagFile = (compiler, from, name) =>
  compiler.project.lookup(path.dirname(from)).get(name)?.template;

describe("compiler/core", () => {
  let tmp;
  beforeEach(() => {
    tmp = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), "marko-core-")),
    );
  });
  afterEach(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const write = (files) => {
    for (const rel in files) {
      const file = path.join(tmp, rel);
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file, files[rel]);
    }
  };

  it("keeps each template's lookup while analyzing an import", async () => {
    write({
      "page.marko": "",
      "tags/card.marko": "",
      "inner/child.marko": "",
      "inner/tags/card/index.marko": "",
    });
    let parent;
    let childFilename;
    const getState = createFileState((file) => ({ filename: file.filename }));
    const compiler = new Compiler({
      root: tmp,
      translator: {
        taglibs: [],
        tagDiscoveryDirs: ["tags"],
        analyze: {
          Program(program) {
            const file = getFile();
            const state = getState();
            assert.equal(file, program.hub.file);
            assert.equal(state.filename, file.filename);
            if (parent) {
              childFilename = file.filename;
              assert.equal(
                resolveTagImport(parent, "<card>"),
                "./tags/card.marko",
              );
              return;
            }

            parent = program;
            const child = loadFileForImport(file, "./inner/child.marko");
            assert.equal(getFile(), file);
            assert.equal(getState(), state);
            assert.deepEqual([...getAnalyzedFiles(file)], [child]);
            assert.deepEqual([...getAnalyzedFiles(child)], []);
            assert.equal(child.filename, childFilename);
            assert.equal(loadFileForImport(child, child.filename), child);
            assert.equal(
              getTagDefForTagName(child, "card").template,
              path.join(tmp, "inner/tags/card/index.marko"),
            );
            assert.equal(
              getTagDefForTagName(file, "card").template,
              path.join(tmp, "tags/card.marko"),
            );
          },
        },
        translate: {
          Program() {
            const file = getFile();
            const state = getState();
            assert.equal(loadFileForImport(file, "./absent.marko"), undefined);
            assert.equal(getState(), state);
            assert.deepEqual(
              [...getAnalyzedFiles(file)].map((child) => child.filename),
              [childFilename],
            );
          },
        },
      },
    });
    await compiler.compile("page.marko");
    await compiler.compile("page.marko", { output: "dom" });
    assert.equal(childFilename, path.join(tmp, "inner/child.marko"));
  });

  it("includes potential installs from each workspace up to the repository", () => {
    write({
      ".git": "gitdir: ../repo",
      "apps/shop/yarn.lock": "",
      "pnpm-lock.yaml": "",
    });
    const files = getInstallStatePaths(path.join(tmp, "apps/shop"));
    assert.ok(files.includes(path.join(tmp, "apps/shop/yarn.lock")));
    assert.ok(files.includes(path.join(tmp, "apps/package-lock.json")));
    assert.ok(files.includes(path.join(tmp, "pnpm-lock.yaml")));
    assert.ok(files.includes(path.join(tmp, "node_modules/.pnpm/lock.yaml")));
    assert.ok(
      files.includes(
        path.join(tmp, "apps/shop/node_modules/.package-lock.json"),
      ),
    );
    assert.ok(!files.includes(path.join(tmp, "../pnpm-lock.yaml")));
    const root = path.parse(tmp).root;
    assert.ok(getInstallStatePaths(root).includes(path.join(root, "bun.lock")));
    const home = process.env.HOME || process.env.USERPROFILE;
    if (home && home !== root) {
      const local = getInstallStatePaths(path.join(home, "app"));
      assert.ok(!local.includes(path.join(home, "yarn.lock")));
      assert.ok(
        getInstallStatePaths(home).includes(path.join(home, "yarn.lock")),
      );
    }
  });

  describe("shared project", () => {
    it("discovers a new tag compiled ahead of its watcher event", async () => {
      write({ "src/page.marko": "<card/>", "src/tags/other.marko": "" });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      assert.throws(
        () => compiler.compileSync("src/page.marko"),
        /Unable to find/,
      );
      const file = "src/tags/card/index.marko";
      write({ [file]: "<div/>" });
      compiler.compileSync(file);
      assert.ok(
        (await project.invalidate(file)).includes(
          path.join(tmp, "src/page.marko"),
        ),
      );
      assert.ok(project.lookup("src").get("card"));
      compiler.compileSync("src/page.marko");
    });

    for (const method of ["invalidate", "revalidate"]) {
      it(`retries an unfinished install on ${method} after a manifest is repaired`, async () => {
        write({
          "package.json": '{"dependencies":{"ui":"1"}}',
          "node_modules/ui/package.json": '{"name":"ui","version":"1.0.0"}',
          "node_modules/ui/marko.json": '{"tags-dir":"./tags"}',
          "node_modules/ui/tags/card.marko": "<div/>",
        });
        const project = new Project({ root: tmp, translator });
        assert.ok(project.lookup(".").get("card"));
        write({
          "package.json": "{",
          "node_modules/ui/package.json": '{"name":"ui","version":"2.0.0"}',
          "node_modules/ui/tags/badge.marko": "<span/>",
        });
        await project.invalidate(["package.json", "package-lock.json"]);
        write({ "package.json": '{"dependencies":{"ui":"2"}}' });
        if (method === "invalidate") await project.invalidate("package.json");
        else await project.revalidate();
        assert.ok(project.lookup(".").get("badge"));
      });
    }

    it("includes the selected tag hook in the discovery digest", async () => {
      write({ "components/card/translate.js": "" });
      const project = new Project({ root: tmp, translator: classTranslator });
      const before = project.lookup(".").digest;
      const file = "components/card/code-generator.js";
      write({ [file]: "" });
      await project.invalidate(file);
      const after = project.lookup(".").digest;
      assert.notEqual(after, before);
      assert.equal(
        after,
        new Project({ root: tmp, translator: classTranslator }).lookup(".")
          .digest,
      );
      fs.unlinkSync(path.join(tmp, file));
      await project.invalidate(file);
      assert.equal(project.lookup(".").digest, before);
    });

    it("keeps a supporting file beside a removed unlisted directory", async () => {
      write({
        "page.marko": "<div/>",
        "page.style.css": "div {}",
        "marko.json": "{}",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const page = () =>
        compiler.compileSync("page.marko", { output: "dom" }).code;
      assert.match(page(), /page\.style\.css/);
      fs.mkdirSync(path.join(tmp, "page.other"));
      write({ "marko.json": '{"tags-dir":"./page.other"}' });
      await compiler.project.invalidate("marko.json");
      assert.match(page(), /page\.style\.css/);
      fs.rmdirSync(path.join(tmp, "page.other"));
      write({ "marko.json": "{}" });
      await compiler.project.invalidate(["marko.json", "page.other"]);
      assert.match(page(), /page\.style\.css/);
    });

    it("revalidates a source-only template when its file appears", async () => {
      const compiler = new Compiler({ root: tmp, translator });
      compiler.compileSync("draft.marko", { source: "<div/>" });
      assert.deepEqual(await compiler.project.revalidate(), []);
      write({ "draft.marko": "<span/>" });
      assert.deepEqual(await compiler.project.revalidate(), [
        path.join(tmp, "draft.marko"),
      ]);
    });

    it("initializes components on a static Lasso page", () => {
      write({
        "package.json": '{"dependencies":{"@lasso/marko-taglib":"*"}}',
        "node_modules/@lasso/marko-taglib/package.json":
          '{"name":"@lasso/marko-taglib","version":"2.0.0"}',
        "node_modules/@lasso/marko-taglib/marko.json":
          '{"<lasso-page>":{"renderer":"./page.js"}}',
        "node_modules/@lasso/marko-taglib/page.js": "",
        "page.marko":
          "$ const title = 'Hello';\n<lasso-page/>\n<h1>${title}</h1>",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const entry = compiler.compileSync("page.marko", { entry: "client" });
      assert.match(entry.code, /\binit\(/);
    });

    it("resolves each reported path from the project, alone or in a single-use iterable", async () => {
      write({
        "src/page.marko": "<tag-a/>",
        "src/tags/tag-a.marko": "<div/>",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      const page = path.join(tmp, "src/page.marko");
      const child = path.join(tmp, "src/tags/tag-a.marko");
      for (const input of [
        "src/tags/tag-a.marko",
        [tmp, "src", ".", "tags", "tag-a.marko"].join(path.sep),
        [tmp, "src", "", "tags", "tag-a.marko"].join(path.sep),
        ["unrelated", "src/tags/tag-a.marko"].values(),
      ]) {
        compiler.compileSync(page);
        assert.deepEqual((await project.invalidate(input)).sort(), [
          page,
          child,
        ]);
      }
      compiler.compileSync(page);
      write({ "src/tags/tag-b.marko": "" });
      assert.deepEqual((await project.invalidate("src/tags/")).sort(), [
        page,
        child,
      ]);
    });

    it("shares inherited tags but keeps each directory's reads and local changes separate", async () => {
      write({ "tags/card.marko": "<div/>" });
      const project = new Project({ root: tmp, translator });
      const a = project.lookup("a");
      const b = project.lookup("b");
      assert.notEqual(a.dependencies, b.dependencies);
      assert.equal(a.tags, b.tags);
      write({ "a/tags/badge.marko": "<div/>" });
      await project.invalidate("a/tags");
      const local = project.lookup("a");
      assert.equal(
        local.tags.find((tag) => tag.name === "badge"),
        local.get("badge"),
      );
      assert.ok(local.get("badge"));
      assert.equal(project.lookup("b").tags, b.tags);
      assert.equal(b.get("badge"), undefined);
      fs.rmSync(path.join(tmp, "a/tags"), { recursive: true });
      await project.invalidate("a/tags");
      assert.equal(project.lookup("a").tags, b.tags);
    });

    it("updates a directory once for mixed changes reported by file or directory", async () => {
      write({
        "pages/a.marko": "<div/>",
        "pages/b.marko": "<div/>",
        "pages/c.marko": "<div/>",
        "pages/b.style.css": "",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      const a = path.join(tmp, "pages/a.marko");
      const b = path.join(tmp, "pages/b.marko");
      const dom = (file) => compiler.compileSync(file, { output: "dom" }).code;
      dom(a);
      dom(b);
      dom("pages/c.marko");
      fs.unlinkSync(path.join(tmp, "pages/b.style.css"));
      write({
        "pages/a.style.scss": "",
        "pages/a.style.css": "",
        "pages/c.style.css.map": "",
      });
      assert.deepEqual(
        (
          await project.invalidate([
            "pages/a.style.scss",
            "pages/c.style.css.map",
            "pages/b.style.css",
            "pages/a.style.css",
            "pages/a.style.scss",
          ])
        ).sort(),
        [a, b],
      );
      assert.match(dom(a), /a\.style\.css/);
      assert.doesNotMatch(dom(b), /b\.style\.css/);
      fs.unlinkSync(path.join(tmp, "pages/a.style.css"));
      fs.unlinkSync(path.join(tmp, "pages/a.style.scss"));
      assert.deepEqual(
        await project.invalidate(["pages/a.style.css", "pages/a.style.scss"]),
        [a],
      );
      assert.doesNotMatch(dom(a), /a\.style/);
      write({
        "pages/a.style.less": "",
        "pages/a.style.scss": "",
        "pages/b.style.css": "",
      });
      const stale = await project.invalidate([
        "pages/a.style.less",
        "pages",
        "pages/b.style.css",
      ]);
      assert.deepEqual(stale.sort(), [a, b]);
      assert.match(dom(a), /a\.style\.less/);
      assert.match(dom(b), /b\.style\.css/);
      fs.unlinkSync(path.join(tmp, "pages/a.style.less"));
      assert.deepEqual(
        await project.invalidate(["pages/a.style.less", "pages"]),
        [a],
      );
      assert.match(dom(a), /a\.style\.scss/);
      assert.deepEqual(await project.invalidate("pages"), []);
    });

    it("detects a skipped file replaced by a tag directory in a batch", async () => {
      write({ "tags/card": "", "tags/other": "", "tags/page.marko": "<div/>" });
      const project = new Project({ root: tmp, translator });
      assert.equal(project.lookup(".").get("card"), undefined);
      fs.unlinkSync(path.join(tmp, "tags/card"));
      write({ "tags/card/index.marko": "<div/>", "tags/.hidden": "" });
      await project.invalidate(["tags/.hidden", "tags/card"]);
      assert.ok(project.lookup(".").get("card"));
      fs.rmSync(path.join(tmp, "tags/card"), { recursive: true });
      fs.unlinkSync(path.join(tmp, "tags/other"));
      await project.invalidate(["tags/card", "tags/other"]);
      assert.equal(project.lookup(".").get("card"), undefined);
    });

    it("evicts every compiler's dependent analyses on a directory rename", async () => {
      write({
        "src/page.marko":
          'import Item from "./partials/nav/item.marko"\n<Item/>',
        "src/partials/nav/item.marko": "<div/>",
        "src/partials2/other.marko": "<div/>",
      });
      const project = new Project({ root: tmp, translator });
      const compilers = [new Compiler(project), new Compiler(project)];
      for (const compiler of compilers) {
        compiler.compileSync("src/page.marko");
        compiler.compileSync("src/partials2/other.marko");
      }
      const caches = [...projects.get(project).analyses].map((ref) =>
        ref.deref(),
      );
      for (const cache of caches) assert.equal(cache.size, 3);
      fs.renameSync(
        path.join(tmp, "src/partials"),
        path.join(tmp, "src/moved"),
      );
      assert.deepEqual(
        (
          await project.invalidate([
            "src/partials",
            "src/moved",
            "src/partials",
          ])
        ).sort(),
        [
          path.join(tmp, "src/page.marko"),
          path.join(tmp, "src/partials/nav/item.marko"),
        ],
      );
      for (const cache of caches)
        assert.deepEqual(
          [...cache.keys()],
          [path.join(tmp, "src/partials2/other.marko")],
        );
      reinstall(project);
      for (const cache of caches) assert.equal(cache.size, 0);
    });

    it("evicts descendants when a reported directory has become a file", async () => {
      write({
        "page.marko": 'import Item from "./parts/nav/item.marko"\n<Item/>',
        "parts/nav/item.marko": "<div/>",
      });
      const compiler = new Compiler({ root: tmp, translator });
      compiler.compileSync("page.marko");
      fs.renameSync(path.join(tmp, "parts"), path.join(tmp, "old"));
      write({ parts: "replacement" });
      assert.ok(
        (await compiler.project.invalidate("parts")).includes(
          path.join(tmp, "page.marko"),
        ),
      );
    });

    it("evicts siblings when only a child of a replaced directory is reported", async () => {
      write({
        "page.marko": 'import Item from "./parts/item.marko"\n<Item/>',
        "parts/item.marko": "<div/>",
        "parts/other.marko": "",
      });
      const compiler = new Compiler({ root: tmp, translator });
      compiler.compileSync("page.marko");
      fs.renameSync(path.join(tmp, "parts"), path.join(tmp, "old"));
      write({ parts: "replacement" });
      const marked = await compiler.project.invalidate("parts/other.marko");
      assert.ok(marked.includes(path.join(tmp, "page.marko")));
    });

    it("rechecks files when a watcher reports a replacement directory with the same names", async () => {
      write({
        "page.marko": 'import Child from "./parts/child.marko"\n<Child/>',
        "parts/child.marko": styled,
        "next/child.marko": styled.replace("red", "green"),
      });
      const compiler = new Compiler({ root: tmp, translator });
      const page = () =>
        compiler.compileSync("page.marko", { entry: "client" });
      assert.match(page().files[0].code, /red/);
      fs.renameSync(path.join(tmp, "parts"), path.join(tmp, "old"));
      fs.renameSync(path.join(tmp, "next"), path.join(tmp, "parts"));
      assert.ok(
        (await compiler.project.invalidate("parts")).includes(
          path.join(tmp, "page.marko"),
        ),
      );
      assert.match(page().files[0].code, /green/);
    });

    it("invalidates through installed templates that read a workspace dependency", async () => {
      write({
        "app/page.marko": 'import Card from "ui/card.marko"\n<Card/>',
        "app/node_modules/ui/package.json": '{"name":"ui"}',
        "app/node_modules/ui/card.marko":
          'import Theme from "theme/x.marko"\n<Theme/>',
        "theme/package.json": '{"name":"theme"}',
        "theme/x.marko": styled,
      });
      fs.symlinkSync(
        path.join(tmp, "theme"),
        path.join(tmp, "app/node_modules/theme"),
        "junction",
      );
      const compiler = new Compiler({
        root: path.join(tmp, "app"),
        translator,
        immutablePackages: true,
      });
      const compile = () =>
        compiler.compileSync("page.marko", { entry: "client" });
      compiler.compileSync("page.marko");
      assert.deepEqual(await compiler.project.revalidate(), []);
      write({ "theme/x.marko": styled.replace("red", "green") });
      assert.ok(
        (await compiler.project.invalidate("../theme/x.marko")).includes(
          path.join(tmp, "app/page.marko"),
        ),
      );
      assert.match(compile().files[0].code, /green/);
      write({ "theme/x.marko": styled });
      assert.ok(
        (await compiler.project.revalidate()).includes(
          path.join(tmp, "app/page.marko"),
        ),
      );
      compiler.compileSync("page.marko");
    });

    it("reports the real missing file for a linked package export", async () => {
      write({
        "app/page.marko": 'import Item from "lib/item.marko"\n<Item/>',
        "app/node_modules/placeholder": "",
        "lib/package.json":
          '{"name":"lib","exports":{"./item.marko":"./views/item.marko"}}',
      });
      fs.symlinkSync(
        path.join(tmp, "lib"),
        path.join(tmp, "app/node_modules/lib"),
        "junction",
      );
      const compiler = new Compiler({
        root: path.join(tmp, "app"),
        translator,
      });
      const failure = await compiler.compile("page.marko").catch((err) => err);
      assert.ok(failure instanceof CompileError, failure.message);
      assert.match(failure.cause.message, /Cannot find module/);
      const paths = new Map();
      forEachDependency(failure.dependencies, (file, kind) =>
        paths.set(file, kind),
      );
      assert.equal(paths.get(path.join(tmp, "lib/package.json")), "file");
      assert.equal(
        paths.get(path.join(tmp, "lib/views/item.marko")),
        "missing",
      );
      write({ "lib/views/item.marko": "<div/>" });
      assert.ok(
        (await compiler.project.revalidate()).includes(
          path.join(tmp, "app/page.marko"),
        ),
      );
      compiler.compileSync("page.marko");
    });

    it("re-resolves lazy imports when a linked package changes its exports", async () => {
      const manifest = (name) =>
        write({
          "lib/package.json": JSON.stringify({
            name: "lib",
            exports: { "./item.marko": "./" + name + ".marko" },
          }),
        });
      manifest("first");
      write({
        "app/package.json": '{"name":"app","dependencies":{"lib":"*"}}',
        "app/node_modules/placeholder": "",
        "app/page.marko":
          'import Child from "lib/item.marko" with { load: "idle" }\n<let/show=true>\n<button onClick() { show = !show }/>\n<if=show>\n  <Child first=1 second=2/>\n</if>',
        "lib/first.marko":
          "<p>${input.first}</p>\n<script>console.log(1)</script>",
        "lib/second.marko":
          "<p>${input.second}</p>\n<script>console.log(1)</script>",
      });
      fs.symlinkSync(
        path.join(tmp, "lib"),
        path.join(tmp, "app/node_modules/lib"),
        "junction",
      );
      fs.copyFileSync(
        path.join(tmp, "app/page.marko"),
        path.join(tmp, "app/other.marko"),
      );
      let reads = 0;
      const compiler = new Compiler({
        root: path.join(tmp, "app"),
        translator,
        linkAssets: runtime,
        immutablePackages: true,
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (file.endsWith(path.join("lib", "package.json"))) reads++;
            return fs.readFileSync(file, encoding);
          },
        },
      });
      const page = (name = "page.marko") =>
        compiler.compileSync(name, { output: "dom" });
      const original = page();
      assert.match(original.code, /input_first\.js/);
      assert.ok(reads);
      reads = 0;
      const paths = new Set();
      forEachDependency(page("other.marko").dependencies, (file) =>
        paths.add(file),
      );
      assert.ok(paths.has(path.join(tmp, "lib/package.json")));
      assert.equal(reads, 0);
      manifest("second");
      const stale = await compiler.project.invalidate("../lib/package.json");
      assert.ok(stale.includes(path.join(tmp, "app/other.marko")));
      assert.match(page().code, /input_second\.js/);
      assert.match(page("other.marko").code, /input_second\.js/);
      manifest("first");
      await compiler.project.revalidate();
      assert.deepEqual(page().files, original.files);
    });

    it("names an invalid manifest, and keeps the last good one until it parses again", async () => {
      write({ "package.json": "{" });
      const invalid = (err) =>
        err instanceof SyntaxError &&
        err.message.includes(path.join(tmp, "package.json"));
      assert.throws(() => new Project({ root: tmp, translator }), invalid);
      write({
        "package.json": '{"name":"app"}',
        "node_modules/ui/package.json": '{"name":"ui"}',
        "node_modules/ui/marko.json": '{"<ui-card>":{"html":true}}',
      });
      const project = new Project({
        root: tmp,
        translator: { ...translator, optionalTaglibs: ["ui"] },
      });
      const card = () => project.lookup(".").get("ui-card");
      assert.equal(card(), undefined);
      // Half written when its install is reported.
      write({ "package.json": '{"name":"app","dependencies":{"ui":' });
      await project.invalidate(["package.json", "package-lock.json"]);
      assert.equal(card(), undefined);
      write({ "package.json": '{"name":"app","dependencies":{"ui":"*"}}' });
      await project.invalidate("package.json");
      assert.ok(card());
    });

    it("watches a linked dependency before it has a taglib", async () => {
      write({
        "app/package.json": '{"dependencies":{"ui":"*"}}',
        "app/node_modules/placeholder": "",
        "ui/package.json": '{"name":"ui","version":"1.0.0"}',
      });
      fs.symlinkSync(
        path.join(tmp, "ui"),
        path.join(tmp, "app/node_modules/ui"),
        "junction",
      );
      const project = new Project({
        root: path.join(tmp, "app"),
        translator,
        immutablePackages: true,
      });
      const config = path.join(tmp, "ui/marko.json");
      const lookup = project.lookup(".");
      let missing = false;
      forEachDependency(lookup.dependencies, (file, kind) => {
        if (file === config && kind === "missing") missing = true;
      });
      assert.ok(missing);
      const before = lookup.digest;
      const add = () =>
        write({
          "ui/marko.json": '{"<ui-card>":{"template":"./card.marko"}}',
          "ui/card.marko": "<div/>",
        });
      add();
      await project.invalidate("../ui");
      assert.notEqual(project.lookup(".").digest, before);
      fs.unlinkSync(config);
      await project.revalidate();
      assert.equal(project.lookup(".").digest, before);
      add();
      await project.revalidate();
      assert.equal(
        project.lookup(".").get("ui-card").template,
        path.join(tmp, "ui/card.marko"),
      );
    });

    it("uses the project filesystem for the default template id root", () => {
      const parent = path.dirname(process.cwd());
      const project = new Project({
        translator,
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (file === path.join(parent, "package.json"))
              return '{"name":"app"}';
            if (file === path.join(process.cwd(), "package.json"))
              throw new Error("missing");
            return fs.readFileSync(file, encoding);
          },
        },
      });
      assert.equal(projects.get(project).idRoot, parent);
      const unpackaged = new Project({
        translator,
        fileSystem: {
          ...fs,
          readFileSync() {
            throw new Error("missing");
          },
        },
      });
      assert.equal(projects.get(unpackaged).idRoot, process.cwd());
    });

    it("refreshes optional taglibs in nested packages after a root manifest change", async () => {
      write({
        "package.json": '{"name":"app"}',
        "nested/package.json": '{"name":"nested"}',
        "node_modules/ui/package.json": '{"name":"ui"}',
        "node_modules/ui/marko.json":
          '{"<ui-card>":{"template":"./card.marko"}}',
        "node_modules/ui/card.marko": "<div/>",
      });
      const project = new Project({
        root: tmp,
        translator: { ...translator, optionalTaglibs: ["ui"] },
      });
      const card = () => project.lookup("nested").get("ui-card");
      assert.equal(card(), undefined);
      write({ "package.json": '{"name":"app","dependencies":{"ui":"*"}}' });
      await project.invalidate("package.json");
      assert.ok(card());
      write({ "package.json": '{"name":"app"}' });
      await project.revalidate();
      assert.equal(card(), undefined);
    });

    it("finds a peer named constructor and imports private tag files by path", () => {
      write({
        "package.json":
          '{"name":"app","dependencies":{},"peerDependencies":{"constructor":"*"}}',
        "node_modules/constructor/package.json":
          '{"name":"constructor","exports":{".":"./index.js"}}',
        "node_modules/constructor/marko.json":
          '{"<card>":{"types":"./card.d.marko","template":"./card.marko"}}',
        "node_modules/constructor/card.marko": "<div/>",
        "node_modules/constructor/card.d.marko": "",
      });
      const lookup = new Project({ root: tmp, translator }).lookup(".");
      assert.equal(
        lookup.importFor("src/page.marko", "card", "type"),
        "../node_modules/constructor/card.d.marko",
      );
      assert.equal(
        lookup.importFor("src/page.marko", "card"),
        "../node_modules/constructor/card.marko",
      );
      write({
        "node_modules/constructor/package.json":
          '{"name":"constructor","exports":{"./card.d.marko":"./redirect.d.marko","./*":"./*"}}',
      });
      const exported = new Project({ root: tmp, translator }).lookup(".");
      assert.equal(
        exported.importFor("src/page.marko", "card", "type"),
        "../node_modules/constructor/card.d.marko",
      );
      assert.equal(
        exported.importFor("src/page.marko", "card"),
        "constructor/card.marko",
      );
    });

    for (const change of [
      "tags/card",
      "tags",
      "tags/card/index.marko",
      undefined,
    ]) {
      it(`discovers a directory replacing a file on ${change || "revalidation"}`, async () => {
        write({ "tags/other.marko": "" });
        const project = new Project({ root: tmp, translator });
        if (change === "tags") project.lookup(".").get("other");
        write({ "tags/card": "" });
        if (change === "tags") await project.invalidate("tags/card");
        const card = () => project.lookup(".").get("card");
        assert.equal(card(), undefined);
        fs.unlinkSync(path.join(tmp, "tags/card"));
        write({ "tags/card/index.marko": "<span/>" });
        if (change) await project.invalidate(change);
        else await project.revalidate();
        assert.ok(card());
      });
    }

    it("discovers a tag folder restored after its tags directory went unreported", async () => {
      write({ "tags/foo/index.marko": "", "tags/other.marko": "" });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      const foo = () => project.lookup(".").get("foo");
      compiler.compileSync("tags/other.marko");
      assert.ok(foo());
      fs.unlinkSync(path.join(tmp, "tags/foo/index.marko"));
      await project.invalidate("tags/foo/index.marko");
      assert.equal(foo(), undefined);
      fs.rmSync(path.join(tmp, "tags"), { recursive: true });
      await project.invalidate("tags/other.marko");
      assert.equal(foo(), undefined);
      write({ "tags/foo/index.marko": "" });
      await project.invalidate("tags/foo/index.marko");
      assert.ok(foo());
    });

    it("inserts a new group in name order without relisting its parent", async () => {
      write({
        "tags/page.marko": "<card/>",
        "tags/z/card.marko": "<div/>",
      });
      const tags = path.join(tmp, "tags");
      let lists = 0;
      const fileSystem = {
        ...fs,
        readdirSync(dir) {
          if (dir === tags) lists++;
          return Object.freeze(fs.readdirSync(dir));
        },
      };
      const options = { root: tmp, translator, fileSystem };
      const compiler = new Compiler(options);
      const { project } = compiler;
      // The page keeps its directory listing across lookup invalidation.
      compiler.compileSync("tags/page.marko");
      const added = "tags/a/card.marko";
      write({ [added]: "<span/>" });
      await project.invalidate(added);
      const live = project.lookup("tags");
      assert.equal(live.get("card").template, path.join(tmp, added));
      assert.equal(lists, 1);
      assert.equal(live.digest, new Project(options).lookup("tags").digest);

      // Only the parent is reported for a batch of removals and additions.
      fs.renameSync(path.join(tags, "a"), path.join(tags, "b"));
      write({ "tags/extra.marko": "", "tags/zz.marko": "" });
      await project.invalidate("tags");
      const next = project.lookup("tags");
      assert.equal(next.get("card").template, path.join(tags, "b/card.marko"));
      assert.equal(next.digest, new Project(options).lookup("tags").digest);
    });

    it("discovers a grouped tag restored after its emptied directories went unreported", async () => {
      write({
        "page.marko": "<foo/><bar/>",
        "tags/foo.marko": "",
        "tags/bar/index.marko": "",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      // A page keeps what it read of the directories until it compiles again.
      const bar = () => {
        try {
          compiler.compileSync("page.marko");
        } catch {
          // Its tags come and go.
        }
        return project.lookup(".").get("bar");
      };
      const change = (file, text) => {
        if (text === undefined) fs.rmSync(path.join(tmp, file));
        else write({ [file]: text });
        return project.invalidate(file);
      };
      assert.ok(bar());
      await change("tags/foo.marko");
      await change("tags/bar/index.marko");
      await change("tags/group/bar.marko", "");
      assert.ok(bar());
      await change("tags/group/bar.marko");
      assert.equal(bar(), undefined);
      // A file watcher reports no directory, and these go holding no file.
      fs.rmSync(path.join(tmp, "tags"), { recursive: true });
      await change("marko.json", "{}");
      assert.equal(bar(), undefined);
      await change("tags/group/bar.marko", "");
      assert.ok(bar());
    });

    it("discovers a tag in a tags directory that replaced a file unreported", async () => {
      write({ tags: "" });
      const { project } = new Compiler({ root: tmp, translator });
      const foo = () => project.lookup(".").get("foo");
      assert.equal(foo(), undefined);
      // A watcher matching files by extension reports neither the file nor the directory.
      fs.rmSync(path.join(tmp, "tags"));
      write({ "tags/foo.marko": "" });
      await project.invalidate("tags/foo.marko");
      assert.ok(foo());
    });

    it("discovers a grouped tag folder restored after its tags directory went unreported", async () => {
      write({
        "tags/group/foo/index.marko": "",
        "tags/group/other.marko": "",
        "tags/other.marko": "",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const { project } = compiler;
      const foo = () => project.lookup(".").get("foo");
      compiler.compileSync("tags/group/other.marko");
      compiler.compileSync("tags/other.marko");
      assert.ok(foo());
      for (const file of [
        "tags/group/foo/index.marko",
        "tags/group/other.marko",
      ]) {
        fs.unlinkSync(path.join(tmp, file));
        await project.invalidate(file);
      }
      assert.equal(foo(), undefined);
      fs.rmSync(path.join(tmp, "tags"), { recursive: true });
      await project.invalidate("tags/other.marko");
      assert.equal(foo(), undefined);
      write({ "tags/group/foo/index.marko": "" });
      await project.invalidate("tags/group/foo/index.marko");
      assert.ok(foo());
    });

    it("invalidates after a replaced lookup lists a directory", async () => {
      write({ "src/tags/card.marko": "" });
      const project = new Project({ root: tmp, translator });
      const replaced = project.lookup("src");
      write({ "src/marko.json": "{}" });
      await project.invalidate("src/marko.json");
      project.lookup("src/tags");
      await project.invalidate("unrelated");
      assert.ok(replaced.get("card"));
      write({ "src/tags/marko.json": "{}" });
      assert.deepEqual(await project.invalidate("src/tags/marko.json"), []);
    });

    it("recovers an unreadable tag directory even without a timestamp change", async () => {
      write({ "tags/card/index.marko": "<span/>" });
      let deny = true;
      const project = new Project({
        root: tmp,
        translator,
        fileSystem: {
          ...fs,
          readdirSync(dir) {
            if (deny && dir === path.join(tmp, "tags/card"))
              throw new Error("denied");
            return fs.readdirSync(dir);
          },
        },
      });
      assert.throws(
        () =>
          new Compiler(project).compileSync("page.marko", {
            source: "<card/>",
          }),
        /denied/,
      );
      deny = false;
      await project.revalidate();
      assert.ok(project.lookup(".").get("card"));
    });

    it("retries a failed tag definition read even when its timestamp is unchanged", async () => {
      write({
        "one/marko.json": '{"tags-dir":"../shared"}',
        "two/marko.json": '{"tags-dir":"../shared"}',
        "shared/card/marko-tag.json": '{"template":"./view.marko"}',
        "shared/card/view.marko": "<div/>",
      });
      const definition = path.join(tmp, "shared/card/marko-tag.json");
      let deny = false;
      const project = new Project({
        root: tmp,
        translator,
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (deny && file === definition) throw new Error("locked");
            return fs.readFileSync(file, encoding);
          },
        },
      });

      // The second lookup fails after the first has recorded a successful read.
      for (const dir of ["one", "two"]) {
        deny = true;
        assert.equal(project.lookup(dir).get("card"), undefined);
        deny = false;
        await project.revalidate();
        const recovered = project.lookup(dir).get("card");
        assert.ok(recovered);
        await project.revalidate();
        assert.equal(project.lookup(dir).get("card"), recovered);
      }
    });

    it("retries failed Class sidecar listings on revalidation", async () => {
      write({ "page.marko": "<div/>", "page.browser.json": "{}" });
      let deny = true;
      const project = new Project({
        root: tmp,
        translator: classTranslator,
        fileSystem: {
          ...fs,
          readdirSync(dir) {
            if (deny && dir === tmp) throw new Error("denied");
            return fs.readdirSync(dir);
          },
        },
      });
      const compile = () =>
        new Compiler(project, { browserManifests: true }).compileSync(
          "page.marko",
          { output: "dom" },
        ).browserManifests;
      assert.equal(compile(), undefined);
      deny = false;
      await project.revalidate();
      assert.deepEqual(compile(), [path.join(tmp, "page.browser.json")]);
    });

    it("includes optional translator packages and their configuration in the digest", () => {
      write({
        "package.json": '{"name":"app"}',
        "node_modules/ui/package.json": '{"name":"ui","version":"1.0.0"}',
        "node_modules/ui/marko.json":
          '{"<ui-card>":{"template":"./card.marko"}}',
        "node_modules/ui/card.marko": "<div/>",
      });
      const project = new Project({
        root: tmp,
        translator: { ...translator, optionalTaglibs: ["ui"] },
      });
      const digest = () => {
        reinstall(project);
        return project.lookup(".").digest;
      };
      const absent = digest();
      write({ "package.json": '{"name":"app","dependencies":{"ui":"*"}}' });
      const installed = digest();
      assert.notEqual(installed, absent);
      write({
        "node_modules/ui/package.json": '{"name":"ui","version":"1.1.0"}',
      });
      const upgraded = digest();
      assert.notEqual(upgraded, installed);
      write({
        "node_modules/ui/marko.json":
          '{"<ui-panel>":{"template":"./card.marko"}}',
      });
      assert.notEqual(digest(), upgraded);
    });

    it("keeps optional definitions ordered and visible across packages", () => {
      write({
        "package.json":
          '{"name":"app","dependencies":{"a":"*"},"devDependencies":{"b":"*"}}',
        "nested/package.json": '{"name":"nested"}',
        "node_modules/a/package.json": '{"name":"a"}',
        "node_modules/a/marko.json": '{"<ui-card>":{"template":"./a.marko"}}',
        "node_modules/a/a.marko": "<div/>",
        "node_modules/b/package.json": '{"name":"b"}',
        "node_modules/b/marko.json":
          '{"<ui-card>":{"template":"./b.marko","@size":"string"}}',
        "node_modules/b/b.marko": "<div/>",
      });
      const project = new Project({
        root: tmp,
        translator: { ...translator, optionalTaglibs: ["a", "b"] },
      });
      const digest = project.lookup(".").digest;
      for (const dir of [".", "nested"]) {
        assert.equal(
          project.lookup(dir).get("ui-card").template,
          path.join(tmp, "node_modules/b/b.marko"),
        );
      }
      write({
        "node_modules/b/marko.json":
          '{"<ui-card>":{"template":"./b.marko","@size":"number"}}',
      });
      reinstall(project);
      assert.notEqual(project.lookup(".").digest, digest);
    });

    it("reads an optional package once when an earlier one also imports it", () => {
      write({
        "package.json": '{"name":"app","dependencies":{"a":"*","b":"*"}}',
        "node_modules/a/package.json": '{"name":"a","version":"1"}',
        "node_modules/a/marko.json": '{"taglib-imports":["b/marko.json"]}',
        "node_modules/b/package.json": '{"name":"b","version":"1"}',
        "node_modules/b/marko.json": '{"<b-card>":{"html":true}}',
      });
      const reads = [];
      const project = new Project({
        root: tmp,
        translator: { ...translator, optionalTaglibs: ["a", "b"] },
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (file.startsWith(path.join(tmp, "node_modules", "b") + path.sep))
              reads.push(path.basename(file));
            return fs.readFileSync(file, encoding);
          },
        },
      });
      assert.ok(project.lookup(".").get("b-card"));
      const before = project.lookup("src").digest;
      assert.deepEqual(reads, ["package.json", "marko.json"]);
      write({ "node_modules/a/package.json": '{"name":"a","version":"2"}' });
      reinstall(project);
      assert.notEqual(project.lookup("src").digest, before);
    });

    it("names a tag by its directory, reading its definition once it is used", () => {
      write({
        "package.json": '{"name":"app","dependencies":{"ui":"*"}}',
        "node_modules/ui/package.json": '{"name":"ui","version":"1"}',
        "node_modules/ui/marko.json": '{"exports":"./tags"}',
        "node_modules/ui/tags/card/marko-tag.json": '{"@size":"string"}',
        "node_modules/ui/tags/card/index.marko": "<div/>",
        "node_modules/ui/tags/group/item/marko-tag.json": '{"name":"ui-item"}',
        "node_modules/ui/tags/group/item/index.marko": "<div/>",
      });
      const reads = [];
      const project = new Project({
        root: tmp,
        translator,
        immutablePackages: true,
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (file.endsWith("marko-tag.json"))
              reads.push(path.basename(path.dirname(file)));
            return fs.readFileSync(file, encoding);
          },
        },
      });
      const lookup = project.lookup(".");
      assert.equal(lookup.get("ui-item"), undefined);
      assert.deepEqual(reads, []);
      assert.ok(lookup.get("card"));
      assert.deepEqual(reads, ["card"]);
      assert.throws(
        () =>
          new Compiler(project).compileSync("page.marko", {
            source: "<item/>",
          }),
        /rename its directory to "ui-item" instead/,
      );
    });

    it("digests an installed tag alike whichever of its names reads it first", () => {
      write({
        "package.json": '{"name":"app"}',
        "a/package.json": '{"dependencies":{"ui":"*"}}',
        "b/package.json": '{"dependencies":{"alias":"*"}}',
        "node_modules/ui/package.json": '{"name":"ui","version":"1"}',
        "node_modules/ui/marko.json": '{"exports":"./tags"}',
        "node_modules/ui/tags/card/marko-tag.json": '{"@size":"string"}',
        "node_modules/ui/tags/card/index.marko": "<div/>",
      });
      fs.symlinkSync(
        path.join(tmp, "node_modules/ui"),
        path.join(tmp, "node_modules/alias"),
        "junction",
      );
      const open = () => new Project({ root: tmp, translator });
      const project = open();
      assert.equal(project.lookup("a").get("missing"), undefined);
      assert.equal(project.lookup("b").get("missing"), undefined);
      assert.ok(project.lookup("a").get("card"));
      assert.equal(project.lookup("b").digest, open().lookup("b").digest);
    });

    it("shares versions with imported definitions, including nested and redirected packages", () => {
      const manifest = (version) =>
        JSON.stringify({
          name: "ui",
          version,
          exports: { "./marko.json": "./lib/ui.json" },
        });
      const ui = "node_modules/kit/node_modules/ui";
      write({
        "package.json": '{"name":"app","dependencies":{"kit":"*","ui":"*"}}',
        "node_modules/kit/package.json": '{"name":"kit","version":"1"}',
        "node_modules/kit/marko.json":
          '{"taglib-imports":["ui/marko.json","./local.json"]}',
        "node_modules/kit/local.json": '{"tags-dir":"./tags"}',
        "node_modules/kit/tags/kit.marko": "<div/>",
        [ui + "/package.json"]: manifest("1"),
        [ui + "/lib/ui.json"]: '{"taglib-imports":["./tags.json"]}',
        [ui + "/lib/tags.json"]: '{"tags-dir":["./one","./two"]}',
        [ui + "/lib/one/inner.marko"]: "<div/>",
        [ui + "/lib/two/second.marko"]: "<div/>",
        "node_modules/ui/package.json": manifest("2"),
        "node_modules/ui/lib/ui.json": '{"<outer>":{"html":true}}',
      });
      let reads = 0,
        scans = 0;
      const project = new Project({
        root: tmp,
        immutablePackages: true,
        translator: { ...translator, optionalTaglibs: ["kit", "ui"] },
        fileSystem: {
          ...fs,
          readFileSync(file, encoding) {
            if (
              file.includes("node_modules") &&
              path.basename(file) === "package.json"
            )
              reads++;
            return fs.readFileSync(file, encoding);
          },
          readdirSync(dir) {
            if (dir.includes("node_modules")) scans++;
            return fs.readdirSync(dir);
          },
        },
      });
      const lookup = project.lookup(".");
      const first = lookup.digest;
      project.lookup("src").digest;
      assert.equal(reads, 3);
      assert.equal(scans, 0);
      assert.ok(lookup.get("outer"));
      assert.equal(
        lookup.get("inner").template,
        path.join(tmp, ui, "lib/one/inner.marko"),
      );
      write({ [ui + "/package.json"]: manifest("3") });
      reinstall(project);
      const next = project.lookup(".").digest;
      assert.notEqual(first, next);
      write({ [ui + "/package.json"]: manifest(undefined) });
      reinstall(project);
      scans = 0;
      project.lookup(".").digest;
      assert.equal(scans, 2);
    });

    it("refreshes shared optional imports through linked manifests and recovers missing exports", async () => {
      const manifest = (file) =>
        JSON.stringify({
          name: "ui",
          version: "1",
          exports: { "./marko.json": "./" + file },
        });
      write({
        "app/package.json": '{"name":"app","dependencies":{"kit":"*"}}',
        "app/node_modules/kit/package.json": '{"name":"kit","version":"1"}',
        "app/node_modules/kit/marko.json":
          '{"taglib-imports":["ui/marko.json"]}',
        "app/page.marko": "<ui-card/>",
        "app/more.json": '{"<extra>":{"html":true}}',
        "app/nested/package.json": '{"name":"nested"}',
        "ui/package.json": manifest("first.json"),
        "ui/first.json": '{"<ui-card>":{"template":"./first.marko"}}',
        "ui/first.marko": "<div/>",
        "ui/second.marko": "<span/>",
      });
      fs.symlinkSync(
        path.join(tmp, "ui"),
        path.join(tmp, "app/node_modules/ui"),
        "junction",
      );
      const project = new Project({
        root: path.join(tmp, "app"),
        immutablePackages: true,
        taglibs: ["./more.json"],
        translator: { ...translator, optionalTaglibs: ["kit"] },
      });
      const compiler = new Compiler(project);
      const compile = () => compiler.compileSync("page.marko").code;
      const nested = () => project.lookup("nested");
      const initial = nested().digest;
      const files = new Set();
      forEachDependency(nested().dependencies, (file) => files.add(file));
      assert.ok(files.has(path.join(tmp, "ui/package.json")));
      assert.ok(files.has(path.join(tmp, "ui/first.json")));
      assert.match(compile(), /first\.marko/);
      write({ "ui/first.json": '{"<ui-card>":{"template":"./second.marko"}}' });
      assert.ok(
        (await project.invalidate("../ui/first.json")).includes(
          path.join(tmp, "app/page.marko"),
        ),
      );
      assert.notEqual(nested().digest, initial);
      assert.match(compile(), /second\.marko/);
      write({ "ui/package.json": manifest("next.json") });
      await project.revalidate();
      assert.match(nested().error, /Import not found/);
      assert.equal(nested().importFor("page.marko", "ui-card"), undefined);
      write({ "ui/next.json": '{"<ui-card>":{"template":"./first.marko"}}' });
      await project.revalidate();
      assert.ok(nested().get("extra"));
      assert.match(compile(), /first\.marko/);
    });

    it("decides path constraints and defaults without reading templates", () => {
      write({
        "tags/card.marko": "<",
        "tags/sub/components/inner.marko": "<",
      });
      const project = new Project({
        root: tmp,
        translator: classTranslator,
        fileSystem: {
          statSync: fs.statSync,
          readdirSync: fs.readdirSync,
          realpathSync: fs.realpathSync,
          readFileSync(file, encoding) {
            assert.ok(!file.endsWith(".marko"));
            return fs.readFileSync(file, encoding);
          },
        },
      });
      const lookup = project.lookup(".");
      assert.equal(lookup.forceAPI, undefined);
      assert.equal(lookup.fallbackAPI, "tags");
      // The same discovery layer applies above, inside and beside tags.
      assert.equal(project.lookup("tags").forceAPI, "tags");
      assert.equal(project.lookup("tags/sub").forceAPI, "tags");
      assert.equal(project.lookup("tags-other").forceAPI, undefined);
      const nested = project.lookup("tags/sub/components");
      assert.equal(nested.forceAPI, undefined);
      assert.equal(nested.fallbackAPI, "class");
      const tags = new Project({ root: tmp, translator }).lookup(".");
      assert.equal(tags.forceAPI, "tags");
      assert.equal(tags.fallbackAPI, "tags");

      write({ "broken/marko.json": "{" });
      const broken = new Project({ root: tmp, translator }).lookup("broken");
      assert.ok(broken.error);
      assert.deepEqual(broken.tags, []);
      assert.equal(broken.forceAPI, "tags");
      assert.equal(broken.fallbackAPI, "tags");
    });

    it("defaults a folder's templates as a new lookup does, once its tags dir is removed", async () => {
      write({ "app/tags/.keep": "" });
      const project = new Project({ root: tmp, translator: classTranslator });
      assert.equal(project.lookup("app").fallbackAPI, "tags");
      fs.rmSync(path.join(tmp, "app/tags"), { recursive: true });
      await project.invalidate("app/tags");
      assert.equal(project.lookup("app").fallbackAPI, "class");
    });

    for (const change of ["app/tags", "app", undefined]) {
      it(`refreshes API selection when a file replaces an unread tags directory on ${change || "revalidation"}`, async () => {
        write({ "app/tags/.keep": "" });
        const project = new Project({ root: tmp, translator: classTranslator });
        assert.equal(project.lookup("app").fallbackAPI, "tags");
        fs.rmSync(path.join(tmp, "app/tags"), { recursive: true });
        write({ "app/tags": "" });
        if (change) await project.invalidate(change);
        else await project.revalidate();
        const lookup = project.lookup("app");
        assert.equal(lookup.fallbackAPI, "class");
        assert.equal(lookup.get("card"), undefined);
      });
    }

    it("tracks a configured tags directory before its tags are read", async () => {
      write({
        "app/marko.json": '{"tags-dir":["../shared.extra","../shared"]}',
        "shared/card.marko": "",
        "shared.extra/.keep": "",
      });
      const project = new Project({ root: tmp, translator });
      assert.equal(project.lookup("app").error, undefined);
      fs.rmSync(path.join(tmp, "shared.extra"), { recursive: true });
      write({ "shared.extra": "" });
      await project.invalidate("shared.extra");
      assert.match(project.lookup("app").error, /does not exist/);
    });

    it("exposes Class nesting and explicit discovery roots without exposing hooks", () => {
      write({
        "marko.json": '{"tags-dir":["./tags","./other/tags"]}',
        "other/tags/extra.marko": "<div/>",
        "tags/fancy/index.marko": "<div/>",
        "tags/fancy/marko-tag.json": '{"@items <item>[]":{}}',
      });
      const project = new Project({ root: tmp, translator: classTranslator });
      assert.deepEqual(project.discoveryNames, [
        "package.json",
        "marko.json",
        ...classTranslator.tagDiscoveryDirs,
      ]);
      const lookup = project.lookup(".");
      assert.equal(project.lookup("tags/fancy").forceAPI, undefined);
      assert.equal(project.lookup("other/tags").forceAPI, "tags");
      assert.equal(lookup.fallbackAPI, "class");
      const item = lookup.get("fancy:item");
      assert.equal(lookup.get("fancy").nestedTags.item, item);
      assert.equal(item.targetProperty, "items");
      assert.ok(item.isNestedTag);
    });

    it("reads imported templates from the project, even after a source override", async () => {
      write({
        "child.marko": styled,
        "page.marko": 'import Child from "./child.marko"\n<Child/>',
      });
      const child = path.join(tmp, "child.marko");
      const blue = styled.replace("red", "blue");
      let edit;
      const project = new Project({
        root: tmp,
        translator,
        fileSystem: {
          statSync: fs.statSync,
          readdirSync: fs.readdirSync,
          readFileSync(file, encoding) {
            if (file === child && edit) return edit;
            return fs.readFileSync(file, encoding);
          },
        },
      });
      const a = new Compiler(project);
      const b = new Compiler(project);
      const entry = (compiler) =>
        compiler.compileSync("page.marko", { entry: "client" }).files[0];
      const direct = a.compileSync(child, { source: blue, output: "dom" })
        .files[0];
      assert.match(direct.code, /blue/);
      for (const compiler of [a, b]) assert.match(entry(compiler).code, /red/);
      edit = blue;
      await project.invalidate(child);
      for (const compiler of [a, b])
        assert.equal(entry(compiler).code, direct.code);
    });

    it("keeps an inline style supplied for one call out of a cycle's other entries", () => {
      const source = styled + "<if=input.x><b/></if>";
      write({
        "tags/a.marko": source,
        "tags/b.marko": "<if=input.x><a/></if>",
      });
      const compiler = new Compiler({
        translator,
        root: tmp,
        linkAssets: runtime,
      });
      const edited = compiler.compileSync("tags/a.marko", {
        source: source.replace("red", "blue"),
        entry: "client",
      });
      assert.match(edited.files[0].code, /blue/);
      const next = compiler.compileSync("tags/b.marko", { entry: "client" });
      assert.match(next.files[0].code, /red/);
    });

    it("drops a cycle through an installed template after a failed translation", () => {
      write({
        "a.marko": "a",
        "b.marko": "b",
        "node_modules/ui/c.marko": "c",
        "other.marko": "other",
      });
      const analyzed = [];
      const compiler = new Compiler({
        root: tmp,
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          analyze: {
            Program() {
              const file = getFile();
              analyzed.push(file.code);
              if (file.code === "a") {
                loadFileForImport(file, "./b.marko");
                loadFileForImport(file, "./other.marko");
              } else if (file.code === "b" || file.code === "edited b") {
                loadFileForImport(file, "./node_modules/ui/c.marko");
              } else if (file.code === "c") {
                loadFileForImport(file, "../../a.marko");
              }
            },
          },
          translate: {
            Program() {
              if (
                getFile().filename === path.join(tmp, "a.marko") &&
                getOutputOptions().output === "html"
              )
                throw new Error("failed translation");
            },
          },
        },
      });
      assert.throws(
        () => compiler.compileSync("a.marko"),
        /failed translation/,
      );
      analyzed.length = 0;
      compiler.compileSync("b.marko");
      assert.deepEqual(analyzed, ["b", "c", "a"]);
      analyzed.length = 0;
      compiler.compileSync("a.marko", { output: "dom" });
      assert.deepEqual(analyzed, []);

      // C holds the disk version of A, so failed edits leave C alone.
      assert.throws(
        () => compiler.compileSync("a.marko", { source: "$ const x = ;" }),
        /Unexpected token/,
      );
      compiler.compileSync("node_modules/ui/c.marko");
      assert.deepEqual(analyzed, []);
      assert.throws(
        () => compiler.compileSync("a.marko", { source: "edit" }),
        /failed translation/,
      );
      compiler.compileSync("node_modules/ui/c.marko");
      assert.deepEqual(analyzed, ["edit"]);

      reinstall(compiler.project);
      analyzed.length = 0;
      const source = "edited b";
      compiler.compileSync("b.marko", { source });
      assert.deepEqual(analyzed, [source, "c", "a", "other"]);
      analyzed.length = 0;
      compiler.compileSync("b.marko", { source, output: "dom" });
      assert.deepEqual(analyzed, []);
    });

    it("keeps short IDs across edits and cache clears", async () => {
      const file = path.join(tmp, "counter.marko");
      const compiler = new Compiler({
        root: tmp,
        translator,
        optimize: { knownTemplates: Object.freeze([file]) },
      });
      const source = counter + "<script>console.log(count)</script>\n";
      compiler.compileSync(file, {
        source: "<style> .a {color: ${input.color}} </style>\n<div/>",
      });
      const html = compiler.compileSync(file, { source }).code;
      const dom = compiler.compileSync(file, { source, output: "dom" }).code;
      assert.match(dom, /_script\("a[0-9]+"/);
      reinstall(compiler.project);
      assert.equal(
        compiler.compileSync(file, { source, output: "dom" }).code,
        dom,
      );
      await compiler.project.invalidate(file);
      assert.equal(compiler.compileSync(file, { source }).code, html);
    });

    it("shares discovery, keeping output, analysis and extracted files local", async () => {
      write({ "page.marko": styled, "tags/card.marko": "<div/>" });
      const project = new Project({ root: tmp, translator });
      const dev = new Compiler(project, { sourceMaps: true, optimize: false });
      const prod = new Compiler(project, { optimize: true });
      const lookup = project.lookup(".");
      const a = dev.compileSync("page.marko");
      const b = prod.compileSync("page.marko");
      assert.ok(a.map);
      assert.equal(b.map, null);
      assert.notEqual(a.code, b.code);
      assert.equal(dev.project.lookup("."), lookup);
      assert.equal(prod.project.lookup("."), lookup);
      assert.throws(() => new Compiler(project, { root: tmp }), /root/);
      assert.ok(a.files[0].map);
      assert.equal(b.files[0].map, null);
      write({ "page.marko": styled.replace("red", "blue") });
      const stale = project.invalidate("page.marko");
      for (const compiler of [dev, prod])
        assert.match(compiler.compileSync("page.marko").files[0].code, /blue/);
      assert.deepEqual(await stale, [path.join(tmp, "page.marko")]);
      assert.equal(project.lookup("."), lookup);
      write({ "page.marko": styled.replace("red", "green") });
      const changed = new Date(1000);
      fs.utimesSync(path.join(tmp, "page.marko"), changed, changed);
      const pending = project.revalidate();
      for (const compiler of [dev, prod])
        assert.match(compiler.compileSync("page.marko").files[0].code, /green/);
      assert.deepEqual(await pending, [path.join(tmp, "page.marko")]);
      reinstall(project);
      assert.match(prod.compileSync("page.marko").files[0].code, /green/);
      assert.notEqual(project.lookup("."), lookup);
    });

    it("keeps tag data immutable and resolves imports at the declaration for another emitter", async () => {
      write({
        "tags/card.marko": "<div/>",
        "src/marko.json":
          '{"<card>":{"template":"./local.marko","types":"./card.d.ts"}}',
        "src/local.marko": "<div/>",
        "src/card.d.ts": "",
      });
      const project = new Project({ root: tmp, translator });
      const lookup = project.lookup("src");
      const card = lookup.get("card");
      assert.equal(
        lookup.tags.find((tag) => tag.name === "card"),
        card,
      );
      assert.equal(lookup.get("div").native, true);
      assert.ok(!("translator" in lookup.get("if")));
      assert.equal(lookup.importFor("page.marko", "card"), "./src/local.marko");
      assert.equal(
        lookup.importFor("page.marko", "card", "type"),
        "./src/card.d.ts",
      );
      assert.equal(
        project.lookup(".").importFor("page.marko", "card"),
        "./tags/card.marko",
      );
      write({ "src/marko.json": "{}" });
      await project.invalidate("src/marko.json");
      assert.notEqual(project.lookup("src"), lookup);
      assert.equal(lookup.get("card"), card);
      assert.equal(
        project.lookup("src").get("card").template,
        path.join(tmp, "tags/card.marko"),
      );
    });
  });

  it("imports the same Class template through a tag and an explicit import", () => {
    write({
      "marko.json":
        '{"<both-tag>":{"template":"./both.marko","renderer":"./both.js"}}',
      "both.marko": "<div/>",
      "both.js": "exports.renderer = () => {};",
    });
    const compiler = new Compiler({ root: tmp, translator: classTranslator });
    for (const source of [
      "<both-tag/>",
      'import Both from "<both-tag>"\n<${Both}/>',
    ]) {
      const { code } = compiler.compileSync("page.marko", { source });
      assert.match(code, /both\.marko/);
      assert.doesNotMatch(code, /both\.js/);
    }
  });

  describe("matches @marko/compiler", () => {
    for (const [output, sourceMaps] of [
      ["html", false],
      ["dom", true],
    ]) {
      it(`for ${output} modules`, async () => {
        const src = counter + styled;
        const expected = legacy(src, filename, { output, sourceMaps });
        const actual = await new Compiler({ translator, sourceMaps }).compile(
          filename,
          { source: src, output },
        );
        assert.equal(actual.code, expected.code);
        assert.equal(JSON.stringify(actual.map), JSON.stringify(expected.map));
      });
    }

    for (const [entry, config] of [
      ["server", { output: "html", entry: "page", ...legacyLinked }],
      ["client", { output: "hydrate", ...legacyLinked }],
      ["load", { output: "dom", entry: "load", ...legacyLinked }],
    ]) {
      it(`for the ${entry} entry`, async () => {
        const expected = legacy(counter, filename, config);
        const actual = await new Compiler({
          translator,
          linkAssets: runtime,
        }).compile(filename, { source: counter, entry });
        assert.equal(actual.code, expected.code);
        assert.equal(actual.map, null);
      });
    }

    for (const [output, sourceMaps] of [
      ["html", false],
      ["dom", true],
    ]) {
      it(`for ${output} CommonJS modules`, async () => {
        // A default import takes the conversion's interop helper, declared after the requires.
        const src = `import x from "./x.js";\n${counter}<div>\${x}</div>\n`;
        const expected = legacy(src, filename, {
          output,
          sourceMaps,
          modules: "cjs",
        });
        const actual = await new Compiler({ translator, sourceMaps }).compile(
          filename,
          { source: src, output, modules: "cjs" },
        );
        assert.match(actual.code, /\$interopDefault\(require/);
        assert.equal(actual.code, expected.code);
        assert.equal(JSON.stringify(actual.map), JSON.stringify(expected.map));
      });
    }

    it("for the client entry without linkAssets, as hydrate", async () => {
      const expected = legacy(counter, filename, { output: "hydrate" });
      const actual = await new Compiler({ translator }).compile(filename, {
        source: counter,
        entry: "client",
      });
      assert.equal(actual.code, expected.code);
    });
  });

  describe("options", () => {
    it("requires a lazy translator's translate visitor only when compiling", () => {
      const project = new Project({ translator: { ...translator, load() {} } });
      assert.ok(project.lookup(".").get("if"));
      const compiler = new Compiler(project);
      assert.throws(
        () => compiler.compileSync(filename, { source: "<div/>" }),
        /must export a "translate" visitor or return it from load\("translate"\)/,
      );
    });

    it("requires the entry builder only for entries", () => {
      const compiler = new Compiler({
        translator: { taglibs: [], tagDiscoveryDirs: [], translate: {} },
      });
      compiler.compileSync(filename, { source: "" });
      assert.throws(
        () => compiler.compileSync(filename, { source: "", entry: "client" }),
        /must provide an entry builder/,
      );
    });

    it("suggests the option a mistyped one meant", () =>
      assert.throws(
        () => new Compiler({ translator, linkassets: "x" }),
        /new Compiler\(\) has no "linkassets" option \(did you mean "linkAssets"\?\)/,
      ));

    it("names the option a legacy one became", () => {
      assert.throws(
        () => new Compiler({ translator, resolveVirtualDependency() {} }),
        /no "resolveVirtualDependency" option; use the result's "files"/,
      );
      assert.throws(
        () => new Compiler({ translator, optimizeKnownTemplates: [] }),
        /use "optimize: \{ knownTemplates \}"/,
      );
    });

    const legacyOnly = [
      "ignoreUnrecognizedTags",
      "writeVersionComment",
      "meta",
      "ast",
      "code",
      "babelConfig",
      "cache",
    ];
    it("keeps the first output out of analysis, even for imports loaded during translation", () => {
      write({ "child.marko": "" });
      const analyzed = [];
      const translated = [];
      const compiler = new Compiler({
        root: tmp,
        sourceMaps: true,
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          analyze: {
            Program() {
              const { markoOpts, opts, filename } = getFile();
              for (const key of [
                "output",
                "entry",
                "modules",
                "hot",
                "hydrateInit",
                "resolveVirtualDependency",
              ]) {
                assert.ok(!(key in markoOpts), key);
              }
              assert.equal(opts.generatorOpts, undefined);
              assert.throws(
                getOutputOptions,
                /only available during translation/,
              );
              analyzed.push(path.basename(filename));
            },
          },
          translate: {
            Program() {
              const opts = getOutputOptions();
              loadFileForImport(getFile(), "./child.marko");
              assert.equal(getOutputOptions(), opts);
              translated.push([opts.output, opts.modules, opts.hot]);
            },
          },
        },
      });
      compiler.compileSync("page.marko", {
        source: "",
        output: "dom",
        modules: "cjs",
        hot: true,
      });
      compiler.compileSync("page.marko", { source: "" });
      assert.deepEqual(analyzed, ["page.marko", "child.marko"]);
      assert.deepEqual(translated, [
        ["dom", "cjs", true],
        ["html", "esm", false],
      ]);
    });

    it("leaves legacy defaults off the translator's options", () => {
      const compiler = new Compiler({
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          translate: {
            Program() {
              const { markoOpts } = getFile();
              assert.ok(!("analyses" in markoOpts));
              for (const key of legacyOnly) assert.ok(!(key in markoOpts), key);
              assert.equal(markoOpts.linkAssets, runtime);
            },
          },
        },
        linkAssets: runtime,
      });
      compiler.compileSync(filename, { source: "" });
    });

    it("keeps version comments, inline metadata and unknown tag overrides in legacy Class builds", () => {
      const compiler = new Compiler({ translator: classTranslator });
      const source = "<div/>";
      for (const output of ["html", "dom"]) {
        const { code } = compiler.compileSync(filename, { source, output });
        assert.doesNotMatch(code, /Compiled using|__filename|\.meta =/);
      }
      const options = {
        translator: classTranslator,
        writeVersionComment: true,
      };
      for (const config of [
        {},
        { meta: false },
        { meta: true },
        { meta: undefined },
      ]) {
        const { code } = legacy(source, filename, { ...options, ...config });
        assert.match(code, /Compiled using/);
        assert.equal(
          code.includes(".meta ="),
          "meta" in config && config.meta !== false,
        );
      }
      const unknown = "<missing-unknown-tag/>";
      assert.throws(
        () => compiler.compileSync(filename, { source: unknown }),
        /missing-unknown-tag/,
      );
      assert.match(
        legacy(unknown, filename, { ...options, ignoreUnrecognizedTags: true })
          .code,
        /missing-unknown-tag/,
      );
    });

    for (const option of [...legacyOnly, "errorRecovery"]) {
      it(`has no ${option} option`, () =>
        assert.throws(
          () => new Compiler({ translator, [option]: undefined }),
          new RegExp(`no "${option}" option; Babel options`),
        ));
    }

    it("takes only translate's options per compile", async () => {
      const marko = new Compiler({ translator });
      // What only translation reads is a compile's own.
      assert.throws(
        () => new Compiler({ translator, hot: true }),
        /no "hot" option; use compile\(\)'s "hot"/,
      );
      await assert.rejects(
        marko.compile(filename, { source: "<div/>", sourceMaps: true }),
        /no "sourceMaps" option; use new Compiler\(\)'s "sourceMaps"/,
      );
      await assert.rejects(
        marko.compile(filename, { source: "<div/>", output: "hydrate" }),
        /invalid "output" "hydrate"/,
      );
      await assert.rejects(
        marko.compile(filename, { source: "<div/>", entry: "page" }),
        /invalid "entry" "page"/,
      );
      await assert.rejects(
        marko.compile(filename, {
          source: "<div/>",
          output: "dom",
          entry: "client",
        }),
        /an entry's output is fixed/,
      );
    });

    it("rejects a module format on either constructor", () => {
      const project = new Project({ translator });
      for (const make of [
        () => new Compiler({ translator, modules: "cjs" }),
        () => new Compiler(project, { modules: "esm" }),
      ]) {
        assert.throws(make, /no "modules" option; use compile\(\)'s "modules"/);
      }
    });

    it("selects the module format for each compile", async () => {
      const marko = new Compiler({ translator });
      const src = `import x from "./x.js";\n<div>\${x}</div>\n`;
      const cjs = await marko.compile(filename, {
        source: src,
        modules: "cjs",
      });
      assert.match(cjs.code, /require\("\.\/x\.js"\)/);
      const esm = await marko.compile(filename, { source: src });
      assert.match(esm.code, /^import x from "\.\/x\.js"/m);
      assert.equal(
        marko.compileSync(filename, { source: src, modules: "cjs" }).code,
        cjs.code,
      );
      assert.throws(
        () => marko.compileSync(filename, { source: src, modules: "amd" }),
        /"modules" must be "esm" or "cjs"/,
      );
    });

    it("takes optimize as a boolean or its options", () =>
      assert.throws(
        () => new Compiler({ translator, optimize: null }),
        /"optimize" must be a boolean or \{ knownTemplates \}/,
      ));

    it("rejects source maps it does not make", () =>
      assert.throws(
        () => new Compiler({ translator, sourceMaps: "inline" }),
        /"sourceMaps" is a boolean/,
      ));

    it("takes patches as a boolean", () =>
      assert.throws(
        () => new Compiler({ translator, patches: "false" }),
        /"patches" is a boolean/,
      ));

    it("takes browserManifests as a boolean", () =>
      assert.throws(
        () => new Compiler({ translator, browserManifests: "true" }),
        /"browserManifests" is a boolean/,
      ));

    it("takes optimize from the environment unless given, as @marko/compiler does", async () => {
      const compile = (options) =>
        new Compiler({ translator, ...options }).compile(filename, {
          source: counter,
          output: "dom",
        });
      const { NODE_ENV, MARKO_DEBUG } = process.env;
      try {
        delete process.env.MARKO_DEBUG;
        process.env.NODE_ENV = "development";
        const dev = (await compile({})).code;
        assert.equal(dev, (await compile({ optimize: false })).code);
        process.env.NODE_ENV = "production";
        const prod = (await compile({})).code;
        assert.notEqual(prod, dev);
        assert.equal(prod, (await compile({ optimize: true })).code);
        // Given, it wins.
        assert.equal((await compile({ optimize: false })).code, dev);
        process.env.MARKO_DEBUG = "1";
        assert.equal((await compile({})).code, dev);
      } finally {
        for (const [key, value] of Object.entries({ NODE_ENV, MARKO_DEBUG })) {
          if (value === undefined) delete process.env[key];
          else process.env[key] = value;
        }
      }
    });

    it("detects marko's translator from root, over a runtime also depended on", () => {
      const fakeTranslator = (name) =>
        `exports.translate = {}; exports.taglibs = []; exports.tagDiscoveryDirs = []; exports.getRuntimeEntryFiles = () => [${JSON.stringify(name)}];\n`;
      write({
        "package.json": JSON.stringify({
          dependencies: { "@marko/runtime-tags": "*", marko: "*" },
        }),
        "node_modules/marko/package.json": "{}",
        "node_modules/marko/translator.js": fakeTranslator("marko"),
        "node_modules/@marko/runtime-tags/package.json": "{}",
        "node_modules/@marko/runtime-tags/translator.js":
          fakeTranslator("runtime-tags"),
      });
      assert.deepEqual(
        new Compiler({ root: tmp }).getRuntimeEntryFiles("dom"),
        ["marko"],
      );
      write({
        "package.json": JSON.stringify({
          dependencies: { "@marko/runtime-tags": "*", "marko-runtime-x": "*" },
        }),
      });
      assert.throws(
        () => new Compiler({ root: tmp }),
        /depends on both "@marko\/runtime-tags" and "marko-runtime-x"/,
      );
    });

    it("uses each workspace's own Marko translator in a mixed installation", () => {
      const tags = createRequire(import.meta.url).resolve(
        "@marko/runtime-tags/translator",
      );
      const interop = classRequire.resolve("marko/translator");
      write({
        "package.json": '{"devDependencies":{"marko":"^6"}}',
        "node_modules/marko/translator.js": `module.exports = require(${JSON.stringify(tags)})`,
        "legacy/package.json": '{"peerDependencies":{"marko":"^5"}}',
        "legacy/node_modules/marko/translator.js": `module.exports = require(${JSON.stringify(interop)})`,
        "legacy/card.marko": "class {}\n<div/>",
        "page.marko": counter,
      });

      const root = new Compiler({ root: tmp });
      const nested = new Compiler({ root: path.join(tmp, "legacy") });
      assert.equal(root.compileSync("page.marko").api, "tags");
      assert.equal(nested.compileSync("card.marko").api, "class");
      assert.equal(nested.compileSync("../page.marko").api, "tags");
      assert.throws(() => root.compileSync("legacy/card.marko"), CompileError);
    });

    it("looks tags up within its root, as @marko/compiler does within the working directory", async () => {
      // Virtual, so nothing above the project has a package.json.
      const root = path.resolve("/v");
      const app = path.join(root, "app");
      const page = path.join(app, "page.marko");
      const files = {
        [path.join(root, "marko.json")]: JSON.stringify({
          "tags-dir": "./shared",
        }),
        [path.join(root, "shared/far-tag.marko")]: "<span>far</span>\n",
        [page]: "<far-tag/>\n",
      };
      const fileSystem = {
        statSync(file) {
          const isFile = file in files;
          if (
            !isFile &&
            !Object.keys(files).some((f) => f.startsWith(file + path.sep))
          ) {
            throw Object.assign(new Error(`ENOENT: ${file}`), {
              code: "ENOENT",
            });
          }
          return { isDirectory: () => !isFile, mtimeMs: 1, ctimeMs: 1 };
        },
        readFileSync(file) {
          if (file in files) return files[file];
          throw Object.assign(new Error(`ENOENT: ${file}`), { code: "ENOENT" });
        },
        readdirSync(dir) {
          const names = new Set();
          for (const f of Object.keys(files)) {
            if (f.startsWith(dir + path.sep))
              names.add(f.slice(dir.length + 1).split(path.sep)[0]);
          }
          return [...names];
        },
      };
      const compile = (dir) =>
        new Compiler({ translator, root: dir, fileSystem }).compile(page);
      // Above its root, outside any package, is not its project.
      await assert.rejects(compile(app), /far-tag/);
      assert.match((await compile(root)).code, /far/);

      // Still its project once what it read is forgotten, for an install or by every compiler.
      const compiler = new Compiler({ translator, root: app, fileSystem });
      reinstall(compiler.project);
      await assert.rejects(compiler.compile(page), /far-tag/);
      taglib.clearCaches();
      await assert.rejects(compiler.compile(page), /far-tag/);

      files[path.join(app, "custom.json")] =
        '{ "<own-tag>": { "template": "./page.marko" } }';
      const scoped = new Compiler({
        translator,
        root: app,
        fileSystem,
        taglibs: ["./custom.json"],
      });
      assert.equal(tagFile(scoped, "page.marko", "own-tag"), page);
    });

    it("sees only its own taglibs, not those registered for the process", async () => {
      write({
        "tags/near-tag.marko": "<span>near</span>\n",
        "near.marko": "<near-tag/>\n",
        "far.marko": "<core-registered-probe/>\n",
      });
      // Process-wide for good: an html tag no other template uses, and a
      // directory only this test has.
      taglib.register(path.join(tmp, "marko.json"), {
        "<core-registered-probe>": { html: true },
      });
      taglib.excludeDir(path.join(tmp, "tags"));
      const legacyCompile = (file) =>
        legacy(fs.readFileSync(file, "utf8"), file, { cache: new Map() });
      // `@marko/compiler` takes both.
      assert.throws(
        () => legacyCompile(path.join(tmp, "near.marko")),
        /near-tag/,
      );
      assert.match(
        legacyCompile(path.join(tmp, "far.marko")).code,
        /<core-registered-probe>/,
      );

      const marko = new Compiler({ translator, root: tmp });
      assert.match((await marko.compile("near.marko")).code, /near-tag\.marko/);
      await assert.rejects(marko.compile("far.marko"), /core-registered-probe/);
    });
  });

  describe("tools", () => {
    // Migrates `<old>` by itself and `<pick>` by a choice, and rejects `<bad>` in analysis.
    const tools = {
      taglibs: [
        [
          "tools",
          {
            migrate: {
              MarkoTag(tag) {
                const { name } = tag.node;
                if (name.value === "old") {
                  diagnosticDeprecate(tag, {
                    label: "Use <new>.",
                    fix() {
                      name.value = "new";
                    },
                  });
                } else if (name.value === "pick") {
                  diagnosticDeprecate(tag, {
                    label: "Pick a tag.",
                    fix: {
                      type: "select",
                      message: "Which tag?",
                      options: [{ value: "a" }, { value: "b" }],
                      apply(value) {
                        if (value) name.value = value;
                      },
                    },
                  });
                }
              },
            },
            "<hooked>": { transform: { MarkoTag() {} } },
            "<broken>": {
              parse(tag) {
                diagnosticError(tag, { label: "Broken tag." });
              },
            },
          },
        ],
      ],
      tagDiscoveryDirs: [],
      analyze: {
        Program() {
          analyzed++;
        },
        MarkoTag(tag) {
          if (tag.node.name.value === "bad") {
            diagnosticError(tag, { label: "Bad tag." });
          } else if (tag.node.name.value === "worse") {
            throw tag.buildCodeFrameError("Worse tag.");
          }
        },
      },
      translate: {
        Program() {
          throw new Error("translated");
        },
      },
    };
    const source = "<old count=(1 as number)/>\n<pick/>\n";
    const legacyTools = (src, config) =>
      legacy(src, path.join(tmp, "page.marko"), {
        translator: tools,
        errorRecovery: true,
        ...config,
      }).code;
    let analyzed;
    beforeEach(() => (analyzed = 0));

    it("analyzes without translating and returns every problem", async () => {
      const compiler = new Compiler({ root: tmp, translator: tools });
      const page = path.join(tmp, "page.marko");
      const { diagnostics } = await compiler.analyze("page.marko", {
        source: source + "<bad/>\n<bad/>\n$ const x = ;",
      });
      assert.deepEqual(
        diagnostics.map(({ type, label, fix }) => [type, label, fix]),
        [
          ["deprecation", "Use <new>.", true],
          [
            "deprecation",
            "Pick a tag.",
            {
              type: "select",
              message: "Which tag?",
              options: [{ value: "a" }, { value: "b" }],
            },
          ],
          ["error", diagnostics[2].label, false],
          ["error", "Bad tag.", false],
          ["error", "Bad tag.", false],
        ],
      );
      assert.match(diagnostics[2].label, /Unexpected token/);
      assert.deepEqual(diagnostics[3].loc.start, { line: 3, column: 0 });
      assert.equal(diagnostics[3].file, page);
    });

    it("analyzes with the translator a template compiles with", async () => {
      const compiler = new Compiler({ root: tmp, translator });
      const { diagnostics } = await compiler.analyze("page.marko", {
        source: "<const/x/>\n<const/y/>",
      });
      assert.equal(diagnostics.length, 2);
      for (const { type, label } of diagnostics) {
        assert.equal(type, "error");
        assert.match(label, /requires a \[`value=` attribute/);
      }
    });

    it("words a problem that frames other places without terminal colors", async () => {
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const { diagnostics } = await compiler.analyze("page.marko", {
        source: "<let/count=1/>\n$ const total = count;",
      });
      assert.match(diagnostics[0].label, /^Cannot mix Tags API and Class API/);
      assert.equal(
        diagnostics[0].label,
        stripVTControlCharacters(diagnostics[0].label),
      );
    });

    it("keeps an analysis until the project reports a change", async () => {
      write({ "page.marko": "<div/>" });
      const compiler = new Compiler({ root: tmp, translator: tools });
      await compiler.analyze("page.marko");
      await compiler.analyze("page.marko");
      assert.equal(analyzed, 1);
      // A compile's analyses, then those of `analyze`.
      const sizes = () =>
        [...projects.get(compiler.project).analyses].map(
          (ref) => ref.deref().size,
        );
      assert.deepEqual(sizes(), [0, 1]);
      await compiler.project.invalidate("page.marko");
      assert.deepEqual(sizes(), [0, 0]);
      await compiler.analyze("page.marko");
      assert.equal(analyzed, 2);
    });

    it("returns a template error analysis throws as its only problem", async () => {
      const compiler = new Compiler({ root: tmp, translator: tools });
      const { diagnostics } = await compiler.analyze("page.marko", {
        source: "<old/>\n<worse/>",
      });
      assert.deepEqual(
        diagnostics.map(({ type, label, loc }) => [type, label, loc.start]),
        [["error", "Worse tag.", { line: 2, column: 0 }]],
      );
    });

    it("leaves a compile failing after its template was analyzed", async () => {
      write({ "page.marko": "<child/>", "tags/child.marko": "<const/x/>" });
      const compiler = new Compiler({ root: tmp, translator });
      assert.deepEqual((await compiler.analyze("page.marko")).diagnostics, []);
      assert.equal(
        (await compiler.analyze("tags/child.marko")).diagnostics.length,
        1,
      );
      for (const file of ["page.marko", "tags/child.marko"]) {
        assert.throws(() => compiler.compileSync(file), /`value=` attribute/);
      }
    });

    it("prints migrated source with every automatic fix, or those chosen", async () => {
      const compiler = new Compiler({ root: tmp, translator: tools });
      const all = await compiler.migrate("page.marko", { source });
      assert.equal(all.code, legacyTools(source, { output: "migrate" }));
      assert.match(all.code, /<new count=1 as number\/>\n<pick\/>/);
      assert.deepEqual(
        all.diagnostics.map(({ label }) => label),
        ["Use <new>.", "Pick a tag."],
      );

      const applyFixes = new Map([[1, "b"]]);
      const chosen = await compiler.migrate("page.marko", {
        source,
        applyFixes,
      });
      assert.equal(
        chosen.code,
        legacyTools(source, { output: "migrate", applyFixes }),
      );
      assert.match(chosen.code, /<old count=1 as number\/>\n<b\/>/);
    });

    it("migrates past a part that does not parse", async () => {
      const compiler = new Compiler({ root: tmp, translator: tools });
      const { code, diagnostics } = await compiler.migrate("page.marko", {
        source: source + "$ const x = ;",
      });
      assert.match(code, /<new count=/);
      assert.match(code, /const x = ;/);
      assert.equal(diagnostics[2].type, "error");
    });

    it("prints source with its TypeScript removed and nothing migrated", async () => {
      write({ "page.marko": source });
      const compiler = new Compiler({ root: tmp, translator: tools });
      const { code } = await compiler.stripTypes("page.marko");
      assert.equal(
        code,
        legacyTools(source, {
          output: "source",
          stripTypes: true,
          errorRecovery: false,
        }),
      );
      assert.match(code, /<old count=1\/>\n<pick\/>/);
      for (const [broken, message] of [
        ["$ const x = ;", /Unexpected token/],
        ["<broken/>", /Broken tag\./],
      ]) {
        await assert.rejects(
          compiler.stripTypes("page.marko", { source: broken }),
          (err) => err instanceof CompileError && message.test(err.message),
        );
      }
    });

    it("points relative TypeScript imports at their JavaScript when asked", async () => {
      const compiler = new Compiler({ root: tmp, translator });
      const source = [
        'import a from "./a.ts";',
        'import b from "./b";',
        'import c from "pkg/c.ts";',
        'import d from "./d.d.ts";',
        'client import "../e.mts";',
        'export { f } from "./f.cts";',
        'export * from "./g.ts";',
        'export * from "./h.d.css.ts";',
        'export * from "./i.css.ts";',
        'static const j = () => import("./j.ts");',
        'static const k = () => import("pkg/k.ts");',
        "static const l = () => import(`./l.mts`);",
        "static const m = () => import(`pkg/m.ts`);",
        "static const n = query => import(`./n.ts${query}`);",
        "<div/>",
      ].join("\n");
      const requests = async (options) =>
        (
          await compiler.stripTypes("page.marko", { source, ...options })
        ).code.match(/"[^"]+"|`[^`]+`/g);
      assert.deepEqual(await requests(), [
        '"./a.ts"',
        '"./b"',
        '"pkg/c.ts"',
        '"./d.d.ts"',
        '"../e.mts"',
        '"./f.cts"',
        '"./g.ts"',
        '"./h.d.css.ts"',
        '"./i.css.ts"',
        '"./j.ts"',
        '"pkg/k.ts"',
        "`./l.mts`",
        "`pkg/m.ts`",
        "`./n.ts${query}`",
      ]);
      assert.deepEqual(
        await requests({ rewriteRelativeImportExtensions: true }),
        [
          '"./a.js"',
          '"./b"',
          '"pkg/c.ts"',
          '"./d.d.ts"',
          '"../e.mjs"',
          '"./f.cjs"',
          '"./g.js"',
          '"./h.d.css.ts"',
          '"./i.css.js"',
          '"./j.js"',
          '"pkg/k.ts"',
          '"./l.mjs"',
          "`pkg/m.ts`",
          "`./n.ts${query}`",
        ],
      );
    });

    it("rejects options the tools do not take", async () => {
      const compiler = new Compiler({ root: tmp, translator: tools });
      await assert.rejects(
        compiler.analyze("page.marko", { output: "html" }),
        /analyze\(\) has no "output" option/,
      );
      await assert.rejects(
        compiler.stripTypes("page.marko", { applyFixes: new Map() }),
        /stripTypes\(\) has no "applyFixes" option/,
      );
      await assert.rejects(
        compiler.migrate("page.marko", { stripTypes: true }),
        /migrate\(\) has no "stripTypes" option/,
      );
    });

    it("says whether hooks compile a tag", () => {
      const lookup = new Project({ root: tmp, translator: tools }).lookup(".");
      assert.equal(lookup.get("hooked").hasHooks, true);
      assert.equal(lookup.get("div").hasHooks, false);
    });
  });

  describe("errors", () => {
    it("reports a missing plugin so a watcher can recover the failed compile", async () => {
      write({
        "page.marko": "<div/>",
        "marko.json": '{"transform":"./missing"}',
      });
      const compiler = new Compiler({ root: tmp, translator });
      const missing = path.join(tmp, "missing.js");
      let paths;
      for (let i = 0; i < 2; i++) {
        paths = [];
        assert.throws(
          () => compiler.compileSync("page.marko"),
          (err) => {
            assert.ok(err instanceof CompileError);
            forEachDependency(err.dependencies, (p) => paths.push(p));
            return /missing/.test(err.message);
          },
        );
      }
      assert.deepEqual(
        paths.filter((p) => p === missing),
        [missing],
      );
      write({ "missing.js": "module.exports = {}" });
      assert.deepEqual(await compiler.project.invalidate(missing), [
        path.join(tmp, "page.marko"),
      ]);
      compiler.compileSync("page.marko");
    });

    it("analyzes a template whose plugin is missing into that problem", async () => {
      write({
        "page.marko": "<div/>",
        "marko.json": '{"transform":"./missing"}',
      });
      const { diagnostics } = await new Compiler({
        root: tmp,
        translator,
      }).analyze("page.marko");
      assert.deepEqual(
        diagnostics.map(({ type, loc }) => [type, loc]),
        [["error", null]],
      );
      assert.match(diagnostics[0].label, /Cannot find module '\.\/missing'/);
    });

    it("reports a plugin that fails to load so a watcher can recover the failed compile", async () => {
      write({
        "page.marko": "<div/>",
        "marko.json": '{"transform":"./plugin"}',
        "plugin.js": 'throw new Error("broken plugin")',
      });
      const compiler = new Compiler({ root: tmp, translator });
      const plugin = path.join(tmp, "plugin.js");
      const paths = new Set();
      assert.throws(
        () => compiler.compileSync("page.marko"),
        (err) => {
          assert.ok(err instanceof CompileError);
          forEachDependency(err.dependencies, (p) => paths.add(p));
          return /broken plugin/.test(err.message);
        },
      );
      assert.ok(paths.has(plugin));
      write({ "plugin.js": "module.exports = {}" });
      assert.deepEqual(await compiler.project.invalidate(plugin), [
        path.join(tmp, "page.marko"),
      ]);
      compiler.compileSync("page.marko");
    });

    it("prints a template whose tag names a missing plugin", () => {
      write({
        "tags/card/index.marko": "<div/>",
        "tags/card/marko-tag.json": '{"transform":"./missing"}',
      });
      const page = path.join(tmp, "page.marko");
      for (const output of ["source", "migrate"]) {
        assert.match(legacy("<card/>", page, { output }).code, /<card\/>/);
      }
      assert.throws(() => legacy("<card/>", page), /missing/);
    });

    it("retains every distinct analysis diagnostic", () => {
      const compiler = new Compiler({
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          translate: {},
          analyze: {
            Program(path) {
              for (let i = 0; i < 9; i++)
                diagnosticError(path, { label: "issue " + i });
            },
          },
        },
      });
      assert.throws(
        () => compiler.compileSync(filename, { source: "" }),
        (err) => {
          assert.ok(err instanceof CompileError);
          assert.equal(err.diagnostics.length, 9);
          assert.equal(err.diagnostics[8].label, "issue 8");
          return true;
        },
      );
    });

    it("keeps a nested compiler's error and its location", () => {
      const child = new Compiler({ root: tmp, translator });
      const outer = new Compiler({
        root: tmp,
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          translate: {
            Program() {
              child.compileSync("child.marko", { source: "<div></span>" });
            },
          },
        },
      });
      assert.throws(
        () => outer.compileSync("page.marko", { source: "" }),
        (err) => {
          assert.ok(err instanceof CompileError);
          assert.equal(err.loc.file, path.join(tmp, "child.marko"));
          return true;
        },
      );
    });

    it("throws a template error in the shape bundlers print", async () => {
      const err = await new Compiler({ translator })
        .compile(filename, { source: "<div>\n  <span>\n</div>\n" })
        .then(
          () => assert.fail("expected an error"),
          (err) => err,
        );
      assert.ok(err instanceof CompileError);
      assert.equal(err.id, filename);
      assert.deepEqual(err.loc, { file: filename, line: 3, column: 0 });
      assert.match(stripVTControlCharacters(err.frame), /<\/div>/);
      assert.equal(err.stack, `CompileError: ${err.message}`);
      assert.deepEqual(
        err.diagnostics.map((d) => [d.type, d.file]),
        [["error", filename]],
      );
    });

    it("throws every error once, not just the first", async () => {
      const err = await new Compiler({ translator })
        .compile(filename, { source: "$ const x = ;\n$ const y = ;\n" })
        .catch((err) => err);
      assert.ok(err instanceof CompileError);
      // Each scriptlet fails to parse.
      assert.equal(err.diagnostics.length, 2);
      assert.match(err.message, /core\.marko:1:\d+\), and 1 more error$/);
      assert.doesNotMatch(err.message, /\n/);
    });

    it("reports each Class translation error at its own location", async () => {
      const err = await new Compiler({ translator: classTranslator })
        .compile(filename, { source: "<macro/>\n<macro/>\n<macro/>" })
        .catch((err) => err);
      assert.ok(err instanceof CompileError);
      assert.match(err.message, /and 2 more errors$/);
      assert.deepEqual(
        err.diagnostics.map((d) => d.loc.start.line),
        [1, 2, 3],
      );
    });

    it("throws an error translate throws", () =>
      assert.rejects(
        new Compiler({ translator }).compile(filename, {
          source: "<const/x/>",
          output: "dom",
        }),
        (err) =>
          err instanceof CompileError &&
          /requires a \[`value=` attribute/.test(err.message),
      ));

    it("fails on an error in a template it loads, as the legacy API does", async () => {
      write({
        "tags/kid.marko": "<div><let=1/></div>\n",
        "page.marko": "<kid/>\n",
      });
      const page = path.join(tmp, "page.marko");
      for (const output of ["html", "dom"]) {
        await assert.rejects(
          new Compiler({ translator, root: tmp }).compile(page, { output }),
          (err) =>
            err.diagnostics[0].file === path.join(tmp, "tags/kid.marko") &&
            /requires a \[tag variable\]/.test(err.diagnostics[0].label) &&
            // Where it is, as editors and terminals count columns.
            /kid\.marko:1:7\)$/.test(err.message),
        );
        assert.throws(() =>
          legacy(fs.readFileSync(page, "utf8"), page, { output }),
        );
      }
    });

    it("says where an error in the compiled template is, in its message", async () => {
      write({ "page.marko": "<div>\n  <let/>\n</div>\n" });
      await assert.rejects(
        new Compiler({ translator, root: tmp }).compile("page.marko"),
        (err) => /page\.marko:2:4\)$/.test(err.message),
      );
    });

    it("reports an error in an import cycle once", async () => {
      write({
        "tags/a.marko": "<if=input.x><b/></if>\n<let=1/>\n",
        "tags/b.marko": "<if=input.x><a/></if>\n",
      });
      const a = path.join(tmp, "tags/a.marko");
      const compiler = new Compiler({ translator, root: tmp });
      for (const file of [a, "tags/b.marko"]) {
        await assert.rejects(
          compiler.compile(file),
          (err) =>
            err.diagnostics.length === 1 && err.diagnostics[0].file === a,
        );
      }
    });

    it("reports a read error whose own `errors` are not a compile's", async () => {
      write({
        "page.marko": 'import Child from "./child.marko"\n<Child/>\n',
        "child.marko": "<div/>\n",
      });
      const child = path.join(tmp, "child.marko");
      const marko = new Compiler({
        translator,
        root: tmp,
        fileSystem: {
          statSync: fs.statSync,
          readdirSync: fs.readdirSync,
          readFileSync(file, encoding) {
            if (file === child)
              throw Object.assign(new Error("EIO: i/o error"), {
                code: "EIO",
                errors: "one sector",
              });
            return fs.readFileSync(file, encoding);
          },
        },
      });
      await assert.rejects(marko.compile("page.marko"), /EIO: i\/o error/);
    });

    it("reports what a failed compile read, so its fix can be watched", async () => {
      write({ "page.marko": "<late-tag/>\n" });
      const marko = new Compiler({ translator, root: tmp });
      const err = await marko.compile("page.marko").catch((err) => err);
      assert.ok(err instanceof CompileError);
      const read = [];
      forEachDependency(err.dependencies, (file, kind) =>
        read.push([file, kind]),
      );
      // Where the tag would be found, which the watcher sees it added to.
      const tags = path.join(tmp, "tags");
      assert.ok(
        read.some(([file]) => file === tags),
        JSON.stringify(read),
      );
      write({ "tags/late-tag.marko": "<span>late</span>\n" });
      assert.deepEqual(
        await marko.project.invalidate(path.join(tags, "late-tag.marko")),
        [path.join(tmp, "page.marko")],
      );
      assert.match((await marko.compile("page.marko")).code, /late-tag/);
    });

    it("keeps the child's lookups and the parent's reads on failure", async () => {
      write({
        "page.marko": 'import Child from "./lib/child.marko"\n<Child/>',
        "lib/child.marko": "<late-tag/>",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const check = async (missing) => {
        const err = await compiler.compile("page.marko").catch((err) => err);
        assert.ok(err instanceof CompileError, err.message);
        const paths = new Set();
        forEachDependency(err.dependencies, (p) => paths.add(p));
        assert.ok(paths.has(path.join(tmp, missing)));
        assert.ok(paths.has(path.join(tmp, "page.marko")));
      };
      await check("lib/tags");
      write({ "lib/marko.json": "{" });
      await compiler.project.invalidate("lib/marko.json");
      await check("lib/marko.json");
    });

    it("keeps both templates' reads when a hook's nested compile fails", async () => {
      write({
        "page.marko": "<div/>",
        "child.marko": "<span/>",
        "data.json": "{}",
      });
      const page = path.join(tmp, "page.marko");
      const child = path.join(tmp, "child.marko");
      const data = path.join(tmp, "data.json");
      const compiler = new Compiler({
        root: tmp,
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          analyze: {
            Program() {
              if (getFile().filename === page) {
                addFileDependency(data);
                compiler.compileSync(child);
              } else {
                throw new Error("child failed");
              }
            },
          },
          translate: {},
        },
      });
      const err = await compiler.compile(page).catch((err) => err);
      assert.ok(err instanceof CompileError);
      assert.equal(err.id, child);
      assert.equal(err.cause.message, "child failed");
      const paths = new Set();
      forEachDependency(err.dependencies, (file) => paths.add(file));
      for (const file of [child, page, data]) assert.ok(paths.has(file), file);
    });

    it("keeps the cause and reads of a taglib that throws an ordinary error", () => {
      const cause = runInNewContext('new Error("broken plugin")');
      const compiler = new Compiler({
        root: tmp,
        translator,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            {
              translate: {
                Program: {
                  enter() {
                    throw cause;
                  },
                },
              },
            },
          ],
        ],
      });
      assert.throws(
        () => compiler.compileSync("page.marko", { source: "<div/>" }),
        (err) => {
          assert.ok(err instanceof CompileError);
          assert.equal(err.cause, cause);
          const paths = new Set();
          forEachDependency(err.dependencies, (p) => paths.add(p));
          return paths.has(path.join(tmp, "page.marko"));
        },
      );
    });

    it("keeps reads made during a failed translation", () => {
      const dependency = path.join(tmp, "data.json");
      const compiler = new Compiler({
        root: tmp,
        translator,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            {
              translate: {
                Program: {
                  enter(program) {
                    addFileDependency(dependency);
                    throw program.buildCodeFrameError(
                      "failed during translate",
                    );
                  },
                },
              },
            },
          ],
        ],
      });
      assert.throws(
        () => compiler.compileSync("page.marko", { source: "<div/>" }),
        (err) => {
          assert.ok(err instanceof CompileError);
          const paths = new Set();
          forEachDependency(err.dependencies, (p) => paths.add(p));
          return paths.has(dependency);
        },
      );
    });

    it("visits the reads of cached children once, including cycles", () => {
      write({
        "page.marko": 'import Child from "./lib/child.marko"\n<Child/>',
        "lib/child.marko": 'import Leaf from "./leaf.marko"\n<Leaf/>',
        "lib/leaf.marko":
          'import Child from "./child.marko"\n<if=input.show><Child/></if>',
      });
      const compiler = new Compiler({ root: tmp, translator });
      compiler.compileSync("page.marko");
      const { dependencies } = compiler.compileSync("page.marko");
      const seen = new WeakSet();
      const paths = [];
      forEachDependency(dependencies, (p) => paths.push(p), seen);
      assert.ok(paths.includes(path.join(tmp, "lib/leaf.marko")));
      forEachDependency(dependencies, () => assert.fail(), seen);
      const again = [];
      forEachDependency(dependencies, (p) => again.push(p));
      assert.deepEqual(again, paths);
    });

    it("watches Class renderers and the templates they load only for entries", () => {
      write({
        "page.marko": "<legacy-x/>",
        "marko.json": '{"<legacy-x>":{"renderer":"./legacy-x.js"}}',
        "legacy-x.js":
          'import X from "./lib/x.marko"; export default (input,out) => X.render(input,out);',
        "lib/x.marko": "<div/>",
        "lib/marko.json": "{}",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const { dependencies } = compiler.compileSync("page.marko", {
        entry: "client",
      });
      const paths = new Set();
      forEachDependency(dependencies, (p) => paths.add(p));
      for (const name of ["legacy-x.js", "lib/x.marko", "lib/marko.json"])
        assert.ok(paths.has(path.join(tmp, name)), name);
      paths.clear();
      forEachDependency(compiler.compileSync("page.marko").dependencies, (p) =>
        paths.add(p),
      );
      for (const name of ["lib/x.marko", "lib/marko.json"])
        assert.ok(!paths.has(path.join(tmp, name)), name);
    });

    it("points a coding agent at the cheat sheet of the translator it resolved from root", async () => {
      write({
        "node_modules/marko-probe/package.json": '{"name":"marko-probe"}',
        "node_modules/marko-probe/translator.js":
          'exports.translate = {}; exports.taglibs = []; exports.tagDiscoveryDirs = []; exports.cheatsheet = "./cheatsheet.md";\n',
        "page.marko": "<div\n",
      });
      const cheatsheet = path.relative(
        process.cwd(),
        path.join(tmp, "node_modules/marko-probe/cheatsheet.md"),
      );
      const { MARKO_AGENT_FIX_GUIDE } = process.env;
      process.env.MARKO_AGENT_FIX_GUIDE = "1";
      try {
        const compiler = new Compiler({
          translator: "marko-probe/translator",
          root: tmp,
        });
        const guide = `Fix guide: READ ${cheatsheet} `;
        await assert.rejects(compiler.compile("page.marko"), (err) =>
          err.message.includes(guide),
        );
        // An analysis reports it on the first error, thrown or recovered.
        for (const source of [undefined, "$ const x = ;"]) {
          const { diagnostics } = await compiler.analyze("page.marko", {
            source,
          });
          assert.ok(diagnostics[0].label.includes(guide), diagnostics[0].label);
        }
        assert.deepEqual(
          (await compiler.analyze("page.marko", { source: "<div/>" }))
            .diagnostics,
          [],
        );
      } finally {
        if (MARKO_AGENT_FIX_GUIDE === undefined) {
          delete process.env.MARKO_AGENT_FIX_GUIDE;
        } else {
          process.env.MARKO_AGENT_FIX_GUIDE = MARKO_AGENT_FIX_GUIDE;
        }
      }
    });

    it("rethrows what is not a template error", () =>
      assert.rejects(
        new Compiler({ translator }).compile(path.join(tmp, "missing.marko")),
        (err) => err.code === "ENOENT",
      ));

    it("needs linkAssets for the server and load entries", async () => {
      const marko = new Compiler({ translator });
      for (const entry of ["server", "load"]) {
        await assert.rejects(
          marko.compile(filename, { source: counter, entry }),
          new RegExp(`the "${entry}" entry links its page's assets`),
        );
      }
    });
  });

  describe("results", () => {
    it("keeps Class bookkeeping private and exposes component paths only through legacy metadata", () => {
      const source = "class {}\n<div/>";
      const { meta } = legacy(source, filename, {
        translator: classTranslator,
      });
      assert.equal(meta.component, "./core.marko");
      assert.deepEqual(Object.keys(meta).sort(), [
        "analyzedTags",
        "api",
        "component",
        "deps",
        "diagnostics",
        "id",
        "tags",
        "watchFiles",
      ]);

      const result = new Compiler({ translator: classTranslator }).compileSync(
        filename,
        { source },
      );
      assert.equal(result.api, "class");
      assert.equal("meta" in result, false);
      assert.equal("component" in result, false);
      assert.equal("analyzedTags" in result, false);
    });

    it("asks a tag hook's script for the module format of each output", () => {
      write({
        "marko.json":
          '{"<scripted>":{"migrate":"./migrate.js"},"<read-late>":{"migrate":"./getter.js"}}',
        // Reads the output being generated itself, as marko-widgets does.
        "getter.js": `const { getFile } = require(${JSON.stringify(classRequire.resolve("@marko/compiler/babel-utils"))});
        module.exports = (tag) => {
          tag.hub.file.metadata.marko.deps.push({
            type: "js",
            virtualPath: "./late.marko.init.js",
            get code() {
              return getFile().markoOpts.modules === "cjs"
                ? 'require("./init")'
                : 'import "./init"';
            },
          });
          tag.remove();
        };`,
        "late.marko": "<read-late/>\n<div/>",
        "migrate.js": `module.exports = (tag) => {
          const { file } = tag.hub;
          file.metadata.marko.deps.push({
            type: "js",
            virtualPath: "./" + file.opts.filename.split(/[\\\\/]/).pop() + ".init.js",
            code: ({ modules }) =>
              modules === "cjs" ? 'require("./init")' : 'import "./init"',
          });
          tag.remove();
        };`,
        "components/child.marko": "<scripted/>\n<div/>",
        "page.marko": "<scripted/>\n<child/>",
      });
      const page = path.join(tmp, "page.marko");
      // Every output shares one analysis.
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      for (const [modules, expected] of [
        ["cjs", 'require("./init")'],
        ["esm", 'import "./init"'],
      ]) {
        assert.deepEqual(
          compiler
            .compileSync(page, { entry: "client", modules })
            .files.map((file) => file.code),
          [expected, expected],
        );
        for (const target of [{ output: "dom" }, { entry: "client" }]) {
          for (const { code } of compiler.compileSync("late.marko", {
            ...target,
            modules,
          }).files) {
            assert.equal(code, expected);
          }
        }
        const { meta } = legacy(fs.readFileSync(page, "utf8"), page, {
          translator: classTranslator,
          modules,
        });
        assert.deepEqual(
          meta.deps.map((dep) => dep.code),
          [expected],
        );
      }
    });

    it("returns warnings alongside the generated code", () => {
      const source = '<div id="first" id="last"/>';
      const { code, diagnostics } = new Compiler({ translator }).compileSync(
        filename,
        { source },
      );
      assert.match(code, /last/);
      assert.doesNotMatch(code, /first/);
      assert.equal(diagnostics.length, 1);
      assert.equal(diagnostics[0].type, "warning");
      assert.equal(diagnostics[0].file, filename);
      assert.match(diagnostics[0].label, /id.*set more than once/);
    });

    it("preserves inline CSS maps for legacy Class builds", () => {
      for (const sourceMaps of ["inline", "both"]) {
        let style;
        legacy("style { div { color: blue } }\n<div/>", filename, {
          translator: classTranslator,
          output: "dom",
          sourceMaps,
          resolveVirtualDependency(_, dep) {
            style = dep;
            return "./style.css";
          },
        });
        const [, data] = style.code.match(
          /\/\*# sourceMappingURL=data:.*;base64,(\S+)\*\//,
        );
        const map = JSON.parse(Buffer.from(data, "base64"));
        assert.deepEqual(map.sources, [filename]);
        assert.equal(!!style.map, sourceMaps === "both");
      }
    });

    it("protects shared empty lists from accidental writes", () => {
      const result = new Compiler({ translator }).compileSync(filename, {
        source: "<div/>",
      });
      for (const list of [
        result.entries,
        result.diagnostics,
        result.files,
        result.sideEffectImports,
      ]) {
        assert.deepEqual(list, []);
        assert.ok(Object.isFrozen(list));
      }
    });

    it("isolates extracted styles and their maps from the cached analysis", () => {
      const compiler = new Compiler({ translator, sourceMaps: true });
      const extract = () =>
        compiler.compileSync(filename, { source: styled }).files[0];
      const file = extract();
      const original = JSON.stringify(file);
      file.code = "";
      file.map.sources[0] = "rewritten";
      file.map.sourcesContent[0] = "";
      file.map.names.push("extra");
      assert.equal(JSON.stringify(extract()), original);
    });

    it("keeps explicit and generated numbered style suffixes distinct", () => {
      const compiler = new Compiler({ translator });
      const explicit = "<style.1.css>c{}</>\n";
      const pair = "<style>a{}</style>\n<style>b{}</style>\n";
      for (const source of [pair + explicit, explicit + pair]) {
        const { files, code } = compiler.compileSync(filename, {
          source,
          output: "dom",
        });
        assert.equal(new Set(files.map((file) => file.id)).size, 3);
        for (const file of files)
          assert.ok(code.includes(path.basename(file.id)));
      }
    });

    it("returns the files a compile extracted, imported as their template with a query", async () => {
      const { code, files } = await new Compiler({
        translator,
        sourceMaps: true,
      }).compile(filename, { source: styled, output: "html" });
      assert.equal(files.length, 1);
      const [file] = files;
      assert.equal(file.id, `${filename}?marko-virtual=.css`);
      assert.ok(code.includes(`import "./core.marko?marko-virtual=.css"`));
      assert.match(file.code, /color: red/);
      assert.ok(file.map, "the extracted file's map");
      assert.deepEqual(
        (
          await new Compiler({ translator }).compile(filename, {
            source: counter,
          })
        ).files,
        [],
      );
    });

    it("returns a template's files from every compile, though its analysis is cached", async () => {
      write({
        "tags/counter.marko": `<let/count=0/>\n<button onClick() { count++ }>\${count}</button>\n${styled}`,
        "page.marko": "<counter/>\n",
      });
      const counter = path.join(tmp, "tags/counter.marko");
      const css = `${counter}?marko-virtual=.css`;
      const marko = new Compiler({ translator, root: tmp });
      const ids = async (file, output) =>
        (await marko.compile(file, { output })).files.map((f) => f.id);
      // The page's compile analyzes the counter, extracting its css, which the
      // page's own code does not import.
      assert.deepEqual(await ids("page.marko", "dom"), []);
      assert.deepEqual(await ids("tags/counter.marko", "dom"), [css]);
      assert.deepEqual(await ids("tags/counter.marko", "html"), [css]);
      await marko.project.invalidate("tags/counter.marko");
      assert.deepEqual(await ids("tags/counter.marko", "html"), [css]);
      // An entry imports the template's module, which imports its css.
      assert.deepEqual(
        (await marko.compile("tags/counter.marko", { entry: "client" })).files,
        [],
      );
    });

    it("returns the files a client entry imports, of templates only the server renders", async () => {
      write({
        "tags/note.marko": `<p class="a">note</p>\n${styled}`,
        "page.marko": `<note/>\n${styled}`,
      });
      const marko = new Compiler({ translator, root: tmp });
      const { code, files } = await marko.compile("page.marko", {
        entry: "client",
      });
      // Neither renders in the browser, so the entry imports their css itself.
      const ids = files.map((f) => f.id).sort();
      assert.deepEqual(ids, [
        `${path.join(tmp, "page.marko")}?marko-virtual=.css`,
        `${path.join(tmp, "tags/note.marko")}?marko-virtual=.css`,
      ]);
      for (const request of ["./page.marko", "./tags/note.marko"]) {
        assert.ok(code.includes(`"${request}?marko-virtual=.css"`), code);
      }
    });

    it("keeps the styles of the analysis used by a cached entry", () => {
      write({
        "page.marko": "<outer/>",
        "tags/outer.marko": "<note/>",
        "tags/note.marko": styled,
      });
      const compiler = new Compiler({ translator, root: tmp });
      const entry = () =>
        compiler.compileSync("page.marko", { entry: "client" });
      const original = entry();
      assert.match(original.files[0].code, /red/);
      compiler.compileSync("tags/note.marko", { source: "<div/>" });
      assert.deepEqual(entry().files, original.files);
    });

    it("rejects ambiguous generated modules from taglib translators", () => {
      const compile = (virtualPath) => {
        const translate = {
          Program: {
            enter({ hub: { file } }) {
              const { resolveVirtualDependency } = file.markoOpts;
              for (const code of ["first", "second"]) {
                resolveVirtualDependency(file.filename, { virtualPath, code });
              }
            },
          },
        };
        return new Compiler({
          translator,
          taglibs: [[path.join(tmp, "marko.json"), { translate }]],
        }).compileSync(filename, { source: counter });
      };
      assert.throws(
        () => compile("./core.marko.css"),
        /Conflicting generated modules/,
      );
      assert.throws(() => compile("./core.css"), /extracted file/);
      assert.throws(() => compile("core.marko.css"), /extracted file/);
      assert.throws(
        () => compile(filename + ".signal.js"),
        /Conflicting generated modules/,
      );
    });

    it("resolves generated requests independently of the compiler and extra host queries", () => {
      const page = path.join(tmp, "page.marko");
      const id = `${page}?marko-virtual=.css`;
      assert.ok(isVirtualFile(id));
      assert.ok(isVirtualFile("?marko-virtual=.css"));
      assert.ok(!isVirtualFile(page));
      assert.ok(!isVirtualFile(page + "?not-marko-virtual=.css"));
      assert.ok(!isVirtualFile(page + "?marko-virtual="));
      assert.ok(isVirtualFile(page + "?t=1&marko-virtual=.css"));
      const expected = { id, owner: page, filename: page + ".css" };
      assert.deepEqual(resolveVirtualFile(id), expected);
      assert.deepEqual(
        resolveVirtualFile(`${tmp}/./page.marko?v=abc&marko-virtual=.css&t=1`),
        expected,
      );
      assert.deepEqual(
        resolveVirtualFile(
          "../page.marko?marko-virtual=.css",
          path.join(tmp, "src/index.marko"),
        ),
        expected,
      );
      assert.equal(resolveVirtualFile(page), undefined);
      assert.equal(resolveVirtualFile("?marko-virtual=.css"), undefined);
      assert.equal(
        resolveVirtualFile("./page.marko?marko-virtual=.css"),
        undefined,
      );
    });

    it("includes bound and side-effect styles on every output, without reading supplied source from disk", () => {
      const compiler = new Compiler({
        translator,
        root: tmp,
        sourceMaps: true,
      });
      const source =
        "<style/s> .b { color: blue } </style>\n<div class=s.b/>\n" + styled;
      for (const output of ["dom", "html"]) {
        for (const modules of ["esm", "cjs"]) {
          const { files, sideEffectImports } = compiler.compileSync(
            "page.marko",
            { source, output, modules },
          );
          assert.equal(files.length, 2);
          assert.ok(files.every((f) => f.map.sourcesContent[0] === source));
          assert.match(
            files.find((f) => f.id.endsWith(".module.css")).code,
            /blue/,
          );
          assert.deepEqual(sideEffectImports.filter(isVirtualFile), [
            "./page.marko?marko-virtual=.css",
          ]);
        }
      }
      assert.deepEqual(
        compiler.compileSync("page.marko", { source: "<p/>" }).files,
        [],
      );
    });

    it("returns lazy modules with each importer across changes to the child and either importer", async () => {
      write({
        "lib/child.marko":
          "<p>${input.value}</p>\n<script>console.log(1)</script>\n",
        "src/page.marko":
          'import Child from "../lib/child.marko" with { load: "idle" }\n<let/show=true>\n<button onClick() { show = !show }/>\n<if=show>\n  <Child value=1 label=2/>\n</if>\n',
      });
      // Lazy loads split only where pages link their assets.
      const marko = new Compiler({
        translator,
        root: tmp,
        linkAssets: runtime,
      });
      const { code, files } = await marko.compile("src/page.marko", {
        output: "dom",
      });
      const child = path.join(tmp, "lib/child.marko");
      for (const file of files) {
        assert.ok(
          file.id.startsWith(`${child}?marko-virtual=.`),
          `${file.id} is named after the child`,
        );
        const query = file.id.slice(child.length);
        assert.ok(
          code.includes(`"../lib/child.marko${query}"`),
          `the page imports ${query} relative to itself`,
        );
        // Its own relative imports resolve beside the child.
        assert.match(file.code, /"\.\/child\.marko"/);
      }
      const value = `${child}?marko-virtual=.input_value.js`;
      assert.ok(files.some(({ id }) => id === value));
      const dom = () =>
        marko.compileSync("src/page.marko", { output: "dom" }).files;
      assert.equal(files.length, 2);
      assert.deepEqual(marko.compileSync(child, { output: "dom" }).files, []);
      assert.deepEqual(marko.compileSync("src/page.marko").files, []);
      assert.deepEqual(dom(), files);
      const common = marko.compileSync("src/page.marko", {
        output: "dom",
        modules: "cjs",
      });
      assert.equal(common.files.length, 2);
      for (const part of common.files) {
        assert.match(part.id, /marko-virtual=\.cjs\./);
        assert.match(part.code, /exports\._ = /);
        assert.match(part.code, /require\("\.\/child.marko"\)/);
      }
      // The child the files are named after changes what the page imports of it.
      write({
        "lib/child.marko":
          "<p>${input.label}</p>\n<script>console.log(1)</script>\n",
      });
      await marko.project.invalidate(child);
      const updated = dom();
      assert.ok(!updated.some((f) => f.id === value));
      assert.match(
        updated.find((f) => f.id.endsWith(".input_label.js")).code,
        /\$input_label/,
      );
      write({
        "other.marko": fs
          .readFileSync(path.join(tmp, "src/page.marko"), "utf8")
          .replace("../lib", "./lib"),
      });
      const second = marko.compileSync("other.marko", { output: "dom" });
      assert.deepEqual(second.files, updated);
      write({ "other.marko": "<div/>" });
      await marko.project.invalidate("other.marko");
      assert.deepEqual(
        marko.compileSync("other.marko", { output: "dom" }).files,
        [],
      );
      assert.deepEqual(dom(), updated);
    });

    it("distinguishes a lazy input named setup from the setup export", () => {
      write({
        "child.marko":
          "<const/{ value: setup }=input/>\n<p>${setup}</p>\n<script>console.log(1)</script>",
        "page.marko":
          'import Child from "./child.marko" with { load: "idle" }\n<let/show=true>\n<button onClick() { show = !show }/>\n<if=show>\n  <Child value=1/>\n</if>',
      });
      const compiler = new Compiler({
        root: tmp,
        translator,
        linkAssets: runtime,
      });
      const { files } = compiler.compileSync("page.marko", { output: "dom" });
      assert.equal(files.length, 2);
      assert.ok(files.some((file) => file.code.includes("export const _ = [")));
      assert.ok(files.some((file) => file.code.includes("as _ }")));
    });

    it("requires resolvable virtual programs for mixed legacy page entries", () => {
      write({ "components/class-list.marko": "class {}\n<div/>" });
      for (const resolveVirtualDependency of [null, () => undefined]) {
        assert.throws(
          () =>
            legacy(
              "<const/a=1/>\n<class-list/>",
              path.join(tmp, "page.marko"),
              {
                translator: classTranslator,
                ...legacyLinked,
                output: "dom",
                entry: "page",
                resolveVirtualDependency,
              },
            ),
          /resolveVirtualDependency.*non-empty/,
        );
      }
    });

    it("validates runtime IDs on interop client entries", () => {
      const compiler = new Compiler({
        root: tmp,
        translator: classTranslator,
        runtimeId: "123-bad",
      });
      assert.throws(
        () =>
          compiler.compileSync("page.marko", {
            entry: "client",
            source: counter,
          }),
        /runtimeId/,
      );
    });

    it("retains the eager assets of a Class template also imported lazily", () => {
      write({
        "child.marko": 'import "./child.css"\n<div/>',
        "page.marko": "",
      });
      const eager = 'import Eager from "./child.marko"\n';
      const deferred =
        'import Child from "./child.marko" with { load: "render" }\n';
      for (const source of [eager + deferred, deferred + eager]) {
        const compiler = new Compiler({
          root: tmp,
          translator: classTranslator,
          linkAssets: runtime,
        });
        const result = compiler.compileSync("page.marko", {
          entry: "client",
          source: source + "<Child/>\n<Eager/>",
        });
        assert.deepEqual(result.sideEffectImports, ["./child.css"]);
      }
    });

    it("includes assets imported only by a generated interop entry", () => {
      write({
        "components/class-list.marko": "class {}\n<div/>",
        "page.marko": styled + "<const/a=1/>\n<class-list/>",
      });
      const compiler = new Compiler({ translator: classTranslator, root: tmp });
      for (const modules of ["esm", "cjs"]) {
        const { files, code, sideEffectImports } = compiler.compileSync(
          "page.marko",
          { entry: "client", modules },
        );
        const css = files.find((f) => f.id.endsWith(".css"));
        const tags = files.find((f) => f.id.endsWith(".hydrate-6.js"));
        assert.equal(files.length, 3);
        assert.match(css.code, /color: red/);
        const request = "./page.marko?marko-virtual=.css";
        assert.ok(tags.code.includes(request));
        assert.ok(!code.includes(request));
        assert.ok(!sideEffectImports.includes(request));
        assert.ok(tags.sideEffectImports.includes(request));
        assert.equal(resolveVirtualFile(request, tags.id).id, css.id);
      }
    });

    for (const [fixture, runtime, options, expected] of [
      [
        "fixtures/import-exported-registered-function",
        translator,
        { output: "dom" },
        [".register-shout.js"],
      ],
      [
        "fixtures-interop/interop-attr-tags-tags-to-class",
        createRequire(import.meta.url)("marko/translator"),
        { entry: "client" },
        [".client.hydrate-6.js", ".client.hydrate-5.js"],
      ],
    ]) {
      it(
        "returns complete generated modules in both formats for " + fixture,
        () => {
          const root = path.resolve(
            import.meta.dirname,
            "../../runtime-tags/src/__tests__",
            fixture,
          );
          for (const optimize of [true, false]) {
            const config = { root, translator: runtime, optimize };
            const compiler = new Compiler(config);
            const { files } = compiler.compileSync("template.marko", options);
            assert.deepEqual(
              files.map((file) => file.id.split("?marko-virtual=")[1]),
              expected,
            );
            const commonJS = { ...options, modules: "cjs" };
            const cjs = compiler.compileSync("template.marko", commonJS);
            assert.equal(cjs.files.length, expected.length);
            for (const part of cjs.files) {
              assert.ok(part.id.includes(".cjs."));
              assert.ok(!files.some((f) => f.id === part.id));
              assert.match(part.code, /require\(/);
              assert.doesNotMatch(part.code, /^(?:export|import) /m);
            }
            assert.deepEqual(
              compiler.compileSync("template.marko", options).files,
              files,
            );

            // The first format to populate the analysis cache must not matter.
            const reverse = new Compiler(config);
            assert.deepEqual(
              reverse.compileSync("template.marko", commonJS).files,
              cjs.files,
            );
            assert.deepEqual(
              reverse.compileSync("template.marko", options).files,
              files,
            );
          }
        },
      );
    }

    for (const [name, runtime, item] of [
      [
        "Tags",
        translator,
        (color) => `<style>.a{color:${color}}</style>\n<div/>`,
      ],
      [
        "Class",
        classTranslator,
        (color) => `style { .a{color:${color}} }\n<div/>`,
      ],
    ]) {
      it(
        "keeps " + name + " styles from two versions of a package distinct",
        () => {
          const pkg = (version) =>
            JSON.stringify({
              name: "lib",
              version,
              exports: { "./public.marko": "./item.marko" },
            });
          write({
            "node_modules/lib/package.json": pkg("1.0.0"),
            "node_modules/lib/item.marko": item("red"),
            "src/node_modules/lib/package.json": pkg("2.0.0"),
            "src/node_modules/lib/item.marko": item("blue"),
            "wrapper.marko": 'import Item from "lib/public.marko"\n<Item/>',
            "src/page.marko":
              'import Item from "lib/public.marko"\nimport Wrapper from "../wrapper.marko"\n<Item/>\n<Wrapper/>',
          });
          const compiler = new Compiler({ root: tmp, translator: runtime });
          const page = path.join(tmp, "src/page.marko");
          const result = compiler.compileSync(page, { entry: "client" });
          const requests = result.sideEffectImports.filter(isVirtualFile);
          assert.equal(requests.length, 2);
          for (const [dir, color] of [
            [".", "blue"],
            ["..", "red"],
          ]) {
            const request =
              dir + "/node_modules/lib/item.marko?marko-virtual=.css";
            assert.ok(requests.includes(request), request);
            assert.ok(result.code.includes(request), result.code);
            const { id } = resolveVirtualFile(request, page);
            const style = result.files.find((file) => file.id === id);
            assert.ok(style?.code.includes(color), id);
          }
        },
      );
    }

    it("ignores Class browser manifests by default", async () => {
      write({ "index.marko": "<div/>", "browser.json": "{}" });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      assert.equal(
        compiler.compileSync("index.marko", { entry: "client" })
          .browserManifests,
        undefined,
      );
      assert.equal(
        compiler.compileSync("index.marko", { output: "dom" }).browserManifests,
        undefined,
      );
      fs.unlinkSync(path.join(tmp, "browser.json"));
      assert.deepEqual(await compiler.project.invalidate("browser.json"), []);
    });

    it("returns Class browser manifests for Lasso even without a script or style", async () => {
      write({
        "page.marko":
          "style { div { color: blue } }\n<static-child/><static-child/>",
        "styled.marko": "<span/>",
        "styled.style.css": "span { color: red }",
        "page.browser.json": "{}",
        "components/static-child/index.marko": "<span/>",
        "components/static-child/browser.json": "{}",
      });
      const compiler = new Compiler({
        root: tmp,
        translator: classTranslator,
        browserManifests: true,
      });
      const page = path.join(tmp, "page.browser.json");
      const child = path.join(tmp, "components/static-child/browser.json");
      assert.deepEqual(
        compiler.compileSync("page.marko", { entry: "client" })
          .browserManifests,
        [page, child],
      );
      assert.deepEqual(
        compiler.compileSync("page.marko", { output: "dom" }).browserManifests,
        [page],
      );
      assert.equal(
        compiler.compileSync("styled.marko", { output: "dom" })
          .browserManifests,
        undefined,
      );
      assert.equal(
        compiler.compileSync("page.marko").browserManifests,
        undefined,
      );
      write({ "styled.browser.json": "{}" });
      await compiler.project.revalidate();
      assert.deepEqual(
        compiler.compileSync("styled.marko", { output: "dom" })
          .browserManifests,
        [path.join(tmp, "styled.browser.json")],
      );
    });

    it("places a lazily loaded package tag's modules beside it", async () => {
      write({
        "node_modules/ui-lib/package.json":
          '{"name":"ui-lib","version":"1.0.0"}',
        "node_modules/ui-lib/badge.marko":
          '<p>${input.value}</p>\n<script>console.log("loaded")</script>\n',
        "src/page.marko":
          'import Badge from "ui-lib/badge.marko" with { load: "idle" }\n<let/show=true>\n<button onClick() { show = !show }/>\n<if=show>\n  <Badge value=1/>\n</if>\n',
      });
      const { code, files } = await new Compiler({
        translator,
        root: tmp,
        linkAssets: runtime,
      }).compile("src/page.marko", { output: "dom" });
      const badge = path.join(tmp, "node_modules/ui-lib/badge.marko");
      assert.ok(files.length > 0);
      for (const file of files) {
        // Not by the package's name, which would resolve to no such file.
        assert.ok(file.id.startsWith(`${badge}?`), file.id);
        assert.ok(
          code.includes(
            `"../node_modules/ui-lib/badge.marko${file.id.slice(badge.length)}"`,
          ),
        );
      }
    });

    it("reports a Class API template's component modules as side-effect imports in browser output", () => {
      write({
        "split/index.marko": "<div onClick('go')>x</div>\n",
        "split/component-browser.js": "export default { go() {} };\n",
        "stateful/index.marko": "<div>x</div>\n",
        "stateful/component.js": "export default { onMount() {} };\n",
        "implicit/index.marko": "<div onClick('go')>x</div>\n",
      });
      const marko = new Compiler({
        translator: createRequire(import.meta.url)("marko/translator"),
        root: tmp,
      });
      for (const [template, request] of [
        ["split/index.marko", "./component-browser.js"],
        ["stateful/index.marko", "./component.js"],
        ["implicit/index.marko"],
      ]) {
        assert.deepEqual(
          marko.compileSync(template, { output: "dom" }).sideEffectImports,
          request ? [request] : [],
        );
        assert.deepEqual(
          marko.compileSync(template, { output: "html" }).sideEffectImports,
          [],
        );
      }
    });

    it("compiles a Class API client entry to its imports and the call initializing them", async () => {
      write({
        "components/x/index.marko": "<div onClick('go')>x</div>\n",
        "components/x/component-browser.js": "module.exports = { go() {} };\n",
        "page.marko": "<x/>\n",
      });
      const marko = new Compiler({
        translator: createRequire(import.meta.url)("marko/translator"),
        root: tmp,
      });
      const { code, files, sideEffectImports } = await marko.compile(
        "page.marko",
        { entry: "client" },
      );
      assert.deepEqual(files, []);
      assert.deepEqual(sideEffectImports, [
        "./components/x/component-browser.js",
      ]);
      assert.match(
        code,
        /import component_0 from "\.\/components\/x\/component-browser\.js"/,
      );
      assert.match(code, /register\("[^"]+", component_0\)/);
      assert.match(code, /\binit\(/);
      const common = marko.compileSync("page.marko", {
        entry: "client",
        modules: "cjs",
      });
      assert.match(
        common.code,
        /require\("\.\/components\/x\/component-browser\.js"\)/,
      );
      assert.deepEqual(common.files, []);
      write({
        "node_modules/ui/package.json": '{ "name": "ui" }\n',
        "node_modules/ui/x.marko": "<div onClick('go')>x</div>\n",
        "node_modules/ui/x.component-browser.js":
          "module.exports = { go() {} };\n",
        "installed.marko": 'import X from "ui/x.marko"\n<X/>\n',
      });
      const installed = path.join(tmp, "installed.marko");
      for (const result of [
        await marko.compile(installed, { entry: "client" }),
        legacy(fs.readFileSync(installed, "utf8"), installed, {
          translator: classTranslator,
          output: "hydrate",
        }),
      ]) {
        assert.match(result.code, /from "ui\/x\.component-browser\.js"/);
        assert.match(result.code, /register\("[^"]+", component_0\)/);
      }
      const manual = await marko.compile("page.marko", {
        entry: "client",
        init: false,
      });
      assert.match(manual.code, /register\("[^"]+", component_0\)/);
      assert.doesNotMatch(manual.code, /\binit\(/);
      assert.equal(
        (await marko.compile("page.marko", { entry: "client" })).code,
        code,
      );
      for (const options of [
        { init: false },
        { entry: "server", init: true },
        { entry: "client", init: 0 },
      ]) {
        await assert.rejects(
          marko.compile("page.marko", options),
          /"init" is a boolean for the "client" entry only/,
        );
      }
    });

    it("resolves nested client packages under browser conditions and leaves external names to the host", () => {
      write({
        "page.marko": "<child/>",
        "components/child.marko":
          'client import "events";\nclient import "buffer";\nclient import "node:url";\nclient import "lib";\n<div/>',
        "components/node_modules/events/package.json":
          '{"name":"events","main":"index.js"}',
        "components/node_modules/events/index.js": "export {};",
        "components/node_modules/lib/package.json":
          '{"name":"lib","exports":{"browser":"./browser.js","default":"./server.js"}}',
        "components/node_modules/lib/browser.js": "export {};",
        "components/node_modules/lib/server.js": "export {};",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const entry = path.join(tmp, "page.marko");
      for (const result of [
        compiler.compileSync(entry, { entry: "client" }),
        legacy(fs.readFileSync(entry, "utf8"), entry, {
          translator: classTranslator,
          output: "hydrate",
        }),
      ]) {
        assert.match(result.code, /import "buffer"/);
        assert.match(result.code, /import "node:url"/);
        assert.match(
          result.code,
          /import "\.\/components\/node_modules\/events\/index\.js"/,
        );
        assert.match(
          result.code,
          /import "\.\/components\/node_modules\/lib\/browser\.js"/,
        );
      }
    });

    it("walks private and nested Class children from the declaring package", () => {
      write({
        "page.marko": 'import Card from "ui/card.marko"\n<Card/>',
        "node_modules/ui/package.json":
          '{"name":"ui","exports":{"./card.marko":"./card.marko"}}',
        "node_modules/ui/card.marko":
          'import Header from "./components/header.marko"\nimport Icon from "icons/x.marko"\nimport "icons/x.css"\nimport "alias/other.css"\n<Header/><Icon/>',
        "node_modules/ui/components/header.marko": "<div/>",
        "node_modules/ui/components/header.style.css": "div{}",
        "node_modules/ui/node_modules/icons/package.json": '{"name":"icons"}',
        "node_modules/ui/node_modules/icons/x.css": ".right{}",
        "node_modules/icons/package.json": '{"name":"icons"}',
        "node_modules/icons/x.css": ".wrong{}",
        "node_modules/ui/node_modules/icons/x.marko":
          "style { p {color: blue} }\n<p/>",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const entry = path.join(tmp, "page.marko");
      for (const result of [
        compiler.compileSync(entry, { entry: "client" }),
        legacy(fs.readFileSync(entry, "utf8"), entry, {
          translator: classTranslator,
          output: "hydrate",
        }),
      ]) {
        assert.match(
          result.code,
          /\.\/node_modules\/ui\/components\/header\.style\.css/,
        );
        assert.match(result.code, /icons\/x\.marko\?marko-virtual=/);
        assert.match(
          result.code,
          /"\.\/node_modules\/ui\/node_modules\/icons\/x\.css"/,
        );
        assert.match(result.code, /"alias\/other\.css"/);
      }
    });

    it("keeps a Tags entry's private roots and nested assets reachable", () => {
      write({
        "page.marko": 'import Card from "ui/card.marko"\n<Card/>',
        "node_modules/ui/package.json":
          '{"name":"ui","exports":{"./card.marko":"./card.marko"}}',
        "node_modules/ui/card.marko":
          'import Header from "./header.marko"\nimport "icons/x.css"\n<Header/>',
        "node_modules/ui/header.marko": counter,
        "node_modules/ui/node_modules/icons/package.json": '{"name":"icons"}',
        "node_modules/ui/node_modules/icons/x.css": ".right{}",
      });
      const compiler = new Compiler({ root: tmp, translator });
      const { sideEffectImports } = compiler.compileSync("page.marko", {
        entry: "client",
      });
      assert.ok(
        sideEffectImports.includes(
          "./node_modules/ui/node_modules/icons/x.css",
        ),
        sideEffectImports.join(", "),
      );
      assert.ok(
        sideEffectImports.includes("./node_modules/ui/header.marko"),
        sideEffectImports.join(", "),
      );
    });

    it("keeps styles of server-only Class children in client entries", () => {
      write({
        "page.marko": "<panel/>",
        "components/panel.marko": "<note/>",
        "components/note.marko": "style { .note { color: red } }\n<div.note/>",
      });
      const compiler = new Compiler({ translator: classTranslator, root: tmp });
      const client = compiler.compileSync("page.marko", { entry: "client" });
      assert.equal(client.files.length, 1);
      assert.match(client.files[0].code, /color: red/);
      assert.doesNotMatch(client.code, /\binit\(/);
    });

    it("maps a Class API client entry's css", async () => {
      write({
        "components/x/index.marko":
          "style { .x { color: red } }\n<div.x onClick('go')>x</div>\n",
        "components/x/component-browser.js": "module.exports = { go() {} };\n",
        "page.marko": "<x/>\n",
      });
      const classTranslator = createRequire(import.meta.url)(
        "marko/translator",
      );
      const marko = new Compiler({
        translator: classTranslator,
        root: tmp,
        sourceMaps: true,
      });
      const client = await marko.compile("page.marko", { entry: "client" });
      // The entry's own map is meaningless; its css has one.
      assert.equal(client.map, null);
      const [css] = client.files;
      assert.match(css.code, /color: red/);
      assert.ok(css.map);
      assert.deepEqual(
        marko.compileSync("page.marko", { entry: "client" }).files,
        client.files,
      );
    });

    it("reserves Class macro names in each output's scope", () => {
      // Only HTML imports an attribute helper that competes for this name.
      const source = `<div id=input.id/>
<marko_attr/>
<macro name="marko_attr">hello</macro>`;
      const options = { root: tmp, translator: classTranslator };
      const compiler = new Compiler(options);
      for (const output of ["dom", "html", "dom"]) {
        const compile = (compiler) =>
          compiler.compileSync("page.marko", { source, output }).code;
        assert.equal(compile(compiler), compile(new Compiler(options)));
      }
    });

    it("includes interactive Tags descendants in lazy Class entries", () => {
      write({
        "page.marko":
          'import Outer from "./components/outer.marko" with { load: "render" }\n<Outer/>',
        "components/outer.marko": "<tags-counter/>",
        "tags/tags-counter.marko": counter,
      });
      const compiler = new Compiler({
        root: tmp,
        translator: classTranslator,
        linkAssets: runtime,
      });
      const [entry] = compiler.compileSync("page.marko").entries;
      assert.equal(entry.kind, "load");
      const result = compiler.compileSync(entry.file, { entry: entry.kind });
      const tags = result.files.find((file) =>
        file.id.endsWith(".hydrate-6.js"),
      );
      assert.ok(tags);
      assert.ok(result.code.includes(path.basename(tags.id)));
      assert.match(tags.code, /tags-counter/);
    });

    it("builds Class server and load entries over a cycle of server-only templates", () => {
      write({
        "page.marko": 'import Child from "./child.marko"\n<Child/>',
        "child.marko":
          'import Page from "./page.marko"\nimport "./child.css"\n<Page/>',
      });
      const compiler = new Compiler({
        root: tmp,
        translator: classTranslator,
        linkAssets: runtime,
        runtimeId: "shop",
      });
      const server = compiler.compileSync("page.marko", { entry: "server" });
      assert.match(server.code, /withPageAssets\(.*"shop"\)/);
      const load = compiler.compileSync("page.marko", { entry: "load" });
      assert.deepEqual(load.sideEffectImports, ["./child.css"]);
    });

    it("distinguishes hot mixed load entries that include extra styles", () => {
      write({
        "modal.marko":
          'import Sub from "./sub.marko" with { load: "render" }\n<child/>\n<Sub/>',
        "sub.marko": "<div/>",
        "sub.style.css": "",
        "components/child.marko": counter,
      });
      const compiler = new Compiler({
        root: tmp,
        translator: classTranslator,
        linkAssets: runtime,
      });
      const load = (hot) =>
        compiler
          .compileSync("modal.marko", { entry: "load", hot })
          .files.find((file) => file.id.endsWith(".hydrate-5.js"));
      const lazy = load(false);
      const eager = load(true);
      assert.doesNotMatch(lazy.code, /sub\.style\.css/);
      assert.match(eager.code, /sub\.style\.css/);
      assert.notEqual(lazy.id, eager.id);
    });

    it("takes hot reload per compile, over one analysis", async () => {
      write({
        "child.marko": "class {}\n<div onClick('go')>child</div>\n",
        "page.marko":
          'import Child from "./child.marko" with { load: "render" }\nclass {}\n<Child/>\n',
      });
      const marko = new Compiler({
        translator: createRequire(import.meta.url)("marko/translator"),
        root: tmp,
        linkAssets: runtime,
      });
      const compile = (hot) =>
        marko.compile("page.marko", { output: "dom", hot });
      // Lazily loaded, then eagerly under hot reload, which already loads every module.
      const lazy = (await compile(false)).code;
      assert.match(lazy, /load-tag-browser/);
      const hot = (await compile(true)).code;
      assert.doesNotMatch(hot, /load-tag-browser|load:/);
      assert.match(hot, /hot-reload\.js/);
      assert.equal((await compile(false)).code, lazy);
      // A client entry for a page that is no component of its own, under hot
      // reload, carries the eagerly loaded child.
      write({
        "plain.marko":
          'import Child from "./child.marko" with { load: "render" }\n<div><Child/></div>\n',
      });
      const entry = await marko.compile("plain.marko", {
        entry: "client",
        hot: true,
      });
      assert.match(entry.code, /child\.marko/);
    });

    it("returns source maps only when the compiler makes them", async () => {
      const compile = (sourceMaps) =>
        new Compiler({ translator, sourceMaps }).compile(filename, {
          source: counter + styled,
          output: "dom",
        });
      const withMaps = await compile(true);
      assert.ok(withMaps.map);
      assert.ok(withMaps.files[0].map, "the extracted file's map");
      assert.doesNotMatch(withMaps.code, /sourceMappingURL/);
      const without = await compile(false);
      assert.equal(without.map, null);
      assert.equal(without.files[0].map, null);
      assert.equal(without.code, withMaps.code);
    });

    it("lists the requests loaded for effects alone, which a tree-shaking build keeps", async () => {
      const { sideEffectImports } = await new Compiler({ translator }).compile(
        filename,
        {
          source: `import "./side.js";\nimport x from "./x.js";\nexport {} from "./empty.js";\nexport { y } from "./y.js";\n<div>\${x}</div>\n`,
        },
      );
      assert.deepEqual(sideEffectImports, ["./side.js", "./empty.js"]);
      // Read before CommonJS turns the imports into requires.
      assert.deepEqual(
        (
          await new Compiler({ translator }).compile(filename, {
            modules: "cjs",
            source: `import "./side.js";\nexport {} from "./empty.js";\n<div/>\n`,
          })
        ).sideEffectImports,
        ["./side.js", "./empty.js"],
      );
    });

    it("carries built-in assets from server-only templates into client entries", () => {
      for (const runtime of [translator, classTranslator]) {
        const result = new Compiler({ translator: runtime }).compileSync(
          filename,
          {
            source: `import "./a.css";\nimport "./b.svg";\nimport "./c.js";\n<div/>`,
            entry: "client",
          },
        );
        assert.deepEqual(result.sideEffectImports, ["./a.css", "./b.svg"]);
      }
    });

    it("reports the browser entries a build needs", async () => {
      write({ "child.marko": counter, "page.marko": lazy });
      const page = path.join(tmp, "page.marko");
      const marko = new Compiler({
        translator,
        linkAssets: runtime,
      });
      const heard = [];
      const linkAssets = Object.freeze({
        runtime,
        onAsset: (kind, file, id) => heard.push({ kind, file, id }),
      });
      legacy(lazy, page, { output: "html", entry: "page", linkAssets });
      const [{ id }] = heard;
      assert.deepEqual(
        (await marko.compile(page, { entry: "server" })).entries,
        [{ kind: "client", file: page, id }],
      );
      const { entries } = await marko.compile(page, { output: "html" });
      assert.deepEqual(
        entries.map((e) => [e.kind, e.file]),
        [["load", path.join(tmp, "child.marko")]],
      );
      // `@marko/compiler`'s `onAsset` hears the same entries, a client one as "page".
      legacy(lazy, page, { output: "html", linkAssets });
      assert.deepEqual(heard, [{ kind: "page", file: page, id }, ...entries]);
      // A compile reports only its own, however often the analysis is reused.
      assert.deepEqual(
        (await marko.compile(page, { output: "html" })).entries,
        entries,
      );
      assert.deepEqual(
        (await new Compiler({ translator }).compile(page)).entries,
        [],
      );
    });

    it("takes linkAssets as the module providing flush", () => {
      assert.throws(
        () => new Compiler({ translator, linkAssets: { runtime } }),
        /"linkAssets" must be the request for the module that provides `flush`/,
      );
    });

    it("lists the runtime files for its own optimize and patches options", () => {
      for (const optimize of [true, false]) {
        for (const patches of [true, false]) {
          const compiler = new Compiler({ translator, optimize, patches });
          for (const output of ["html", "dom"]) {
            assert.deepEqual(
              compiler.getRuntimeEntryFiles(output),
              translator.getRuntimeEntryFiles(output, optimize, patches),
            );
          }
        }
      }
    });

    it("isolates patch analysis on a shared project", () => {
      const project = new Project({ root: tmp, translator });
      const page = "page.marko";
      write({ [page]: "<p>${input.title}</p>" });
      const plain = new Compiler(project);
      const patches = new Compiler(project, { patches: true });
      assert.equal(plain.compileSync(page, { entry: "client" }).code, "");
      assert.match(patches.compileSync(page).code, /\/html\/patch"/);
      assert.match(
        patches.compileSync(page, { entry: "client" }).code,
        /\/dom\/patch"/,
      );
      assert.equal(plain.compileSync(page, { entry: "client" }).code, "");
    });

    it("makes template ids relative to root", async () => {
      write({ "pages/page.marko": counter });
      const { code } = await new Compiler({
        translator,
        root: tmp,
        optimize: false,
      }).compile("pages/page.marko");
      assert.match(code, /_template\("pages\/page\.marko"/);
    });

    it("gives taglib hooks file paths without Babel plugin configuration", async () => {
      let opts;
      await new Compiler({
        translator,
        optimize: false,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            {
              translate: {
                Program: {
                  enter(program) {
                    opts = program.hub.file.opts;
                  },
                },
              },
            },
          ],
        ],
      }).compile(filename, { source: counter });
      assert.equal(opts.filename, filename);
      assert.equal(opts.cwd, process.cwd());
      assert.equal(
        opts.filenameRelative,
        path.relative(process.cwd(), filename),
      );
      assert.equal(opts.sourceFileName, path.basename(filename));
      assert.equal(opts.plugins, undefined);
      assert.equal(opts.presets, undefined);
    });

    // `@marko/babel-utils` before 6.6.4 names its imports with it.
    it("gives taglib hooks the scope of the file", async () => {
      let name;
      await new Compiler({
        translator,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            {
              translate: {
                Program: {
                  enter(program) {
                    name = program.hub.file.scope.generateUid("data");
                  },
                },
              },
            },
          ],
        ],
      }).compile(filename, { source: counter });
      assert.equal(name, "_data");
    });

    it("gives transforms the file names of the template a tag loads too", async () => {
      write({
        "page.marko": "<child/>",
        "tags/child.marko": "<div/>",
      });
      const names = {};
      await new Compiler({
        root: tmp,
        translator,
        optimize: false,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            {
              transform: {
                Program(program) {
                  const { opts } = program.hub.file;
                  names[opts.sourceFileName] = opts.filenameRelative;
                },
              },
            },
          ],
        ],
      }).compile("page.marko");
      assert.deepEqual(names, {
        "page.marko": path.relative(
          process.cwd(),
          path.join(tmp, "page.marko"),
        ),
        "child.marko": path.relative(
          process.cwd(),
          path.join(tmp, "tags/child.marko"),
        ),
      });
    });

    it("reports the plugin a taglib file names, and not one a taglib registered by name does", async () => {
      write({ "plugin.js": "module.exports = { Program() {} };" });
      const plugin = path.join(tmp, "plugin.js");
      const reads = async (id) => {
        const { dependencies } = await new Compiler({
          root: tmp,
          translator,
          taglibs: [[id, { transform: plugin }]],
        }).compile("page.marko", { source: "<div/>" });
        const paths = [];
        forEachDependency(dependencies, (file) => paths.push(file));
        return paths.includes(plugin);
      };
      assert.ok(await reads(path.join(tmp, "marko.json")));
      // As a translator's own: it comes and goes with its package.
      assert.ok(!(await reads("registered")));
    });

    it("builds entries from the analysis in a fresh module on every call", () => {
      let analysis;
      const kinds = [];
      const compiler = new Compiler({
        linkAssets: runtime,
        translator: {
          taglibs: [],
          tagDiscoveryDirs: [],
          translate: {
            Program() {
              assert.fail("template translation ran for an entry");
            },
          },
          analyze: {
            Program(path) {
              assert.equal(analysis, undefined);
              analysis = path.node;
            },
          },
          entry: {
            build(file, template, kind) {
              kinds.push(kind);
              assert.equal(template.ast.program, analysis);
              assert.notEqual(file.ast.program, analysis);
              assert.deepEqual(file.ast.program.body, []);
              assert.deepEqual(file.ast.program.directives, []);
              assert.notEqual(file.ast.program.directives, analysis.directives);
              return [];
            },
          },
        },
      });
      for (const entry of ["client", "server", "load"]) {
        compiler.compileSync(filename, {
          source: "<div/>",
          entry,
          modules: "cjs",
        });
      }
      assert.deepEqual(kinds, ["client", "server", "load"]);
      assert.equal(analysis.body[0].type, "MarkoTag");
      assert.deepEqual(analysis.directives, []);
    });

    it("runs taglib translators on templates, not entries", async () => {
      let runs = 0;
      const marko = new Compiler({
        translator,
        linkAssets: runtime,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            { translate: { Program: { enter: () => runs++ } } },
          ],
        ],
      });
      await marko.compile(filename, { source: counter, output: "dom" });
      assert.equal(runs, 1);
      for (const entry of ["server", "client", "load"]) {
        await marko.compile(filename, { source: counter, entry });
      }
      assert.equal(runs, 1);
    });
  });

  it("honors an invalidation during transform", () => {
    const dep = path.join(tmp, "data.txt");
    write({ "data.txt": "a", "page.marko": "" });
    let transforms = 0;
    const compiler = new Compiler({
      root: tmp,
      translator: {
        taglibs: [],
        tagDiscoveryDirs: [],
        translate: {},
        transform: {
          Program() {
            addFileDependency(dep);
            if (!transforms++) compiler.project.invalidate(dep);
          },
        },
      },
    });
    compiler.compileSync("page.marko");
    compiler.compileSync("page.marko");
    assert.equal(transforms, 2);
  });

  describe("caching and watching", () => {
    it("applies an invalidation to compiles asked for before it resolves", async () => {
      write({ "page.marko": "<child/>\n" });
      const marko = new Compiler({ translator, root: tmp });
      await assert.rejects(marko.compile("page.marko"), /child/);
      write({ "tags/child.marko": "<span/>\n" });
      const stale = marko.project.invalidate("tags/child.marko");
      assert.match((await marko.compile("page.marko")).code, /child\.marko/);
      assert.deepEqual(await stale, [path.join(tmp, "page.marko")]);
    });

    it("stops reading value imports once Class hydration is known", async () => {
      write({
        "page.marko":
          'import Child from "./tags/child.marko"\nclass {}\n<div>${Child.name}</div>',
        "wrapper.marko":
          'import Page from "./page.marko"\n' +
          'import Counter from "./tags/counter.marko"\n' +
          'import Child from "./tags/child.marko"\n' +
          "$ const tags = [Page, Counter, Child];\n<div>${tags.length}</div>",
        "tags/counter.marko": counter,
        "tags/child.marko": "<",
      });
      const compiler = new Compiler({ root: tmp, translator: classTranslator });
      const wrapper = path.join(tmp, "wrapper.marko");
      for (const file of ["page.marko", wrapper]) {
        assert.deepEqual((await compiler.analyze(file)).diagnostics, []);
        compiler.compileSync(file, { output: "html" });
      }
      write({ "tags/child.marko": counter });
      assert.deepEqual(
        await compiler.project.invalidate("tags/child.marko"),
        [],
      );

      write({ "tags/counter.marko": "<span/>" });
      assert.deepEqual(
        (await compiler.project.invalidate("tags/counter.marko")).sort(),
        [path.join(tmp, "tags/counter.marko"), wrapper],
      );
      compiler.compileSync(wrapper, { output: "html" });
      assert.deepEqual(
        (await compiler.project.invalidate("tags/child.marko")).sort(),
        [path.join(tmp, "tags/child.marko"), wrapper],
      );
    });

    it("reports what a compile read, and what to compile again", async () => {
      write({
        "tags/child.marko": counter,
        "page.marko": "<child/>\n",
      });
      const page = path.join(tmp, "page.marko");
      const child = path.join(tmp, "tags/child.marko");
      const marko = new Compiler({ translator, root: tmp });
      const read = [];
      forEachDependency(
        (await marko.compile("page.marko")).dependencies,
        (file, kind) => read.push([file, kind]),
      );
      assert.ok(
        read.some(([file, kind]) => file === child && kind === "file"),
        JSON.stringify(read),
      );
      // The template changed, and those that read it.
      assert.deepEqual(
        (await marko.project.invalidate("tags/child.marko")).sort(),
        [page, child].sort(),
      );
      assert.deepEqual(await marko.project.invalidate(child), []);
    });

    it("revalidates a template given its source, as changed on disk", async () => {
      write({ "page.marko": counter });
      const page = path.join(tmp, "page.marko");
      const marko = new Compiler({ translator, root: tmp });
      await marko.compile(page, { source: counter });
      assert.deepEqual(await marko.project.revalidate(), []);
      const later = new Date(Date.now() + 2000);
      fs.utimesSync(page, later, later);
      assert.deepEqual(await marko.project.revalidate(), [page]);
    });

    it("runs a file system's methods on the object given", async () => {
      write({ "page.marko": counter });
      class CountingFS {
        #reads = 0;
        get reads() {
          return this.#reads;
        }
        statSync(file) {
          this.#reads++;
          return fs.statSync(file);
        }
        readFileSync(file, encoding) {
          this.#reads++;
          return fs.readFileSync(file, encoding);
        }
        readdirSync(dir) {
          this.#reads++;
          return fs.readdirSync(dir);
        }
      }
      const fileSystem = new CountingFS();
      await new Compiler({ translator, root: tmp, fileSystem }).compile(
        path.join(tmp, "page.marko"),
      );
      assert.ok(fileSystem.reads > 0);
    });

    it("revalidates files and directories on a virtual clock", async () => {
      write({ "page.marko": "<div/>" });
      let time = 1;
      let dirTime = 1;
      const fileSystem = {
        ...fs,
        statSync(path) {
          const stats = fs.statSync(path);
          stats.mtimeMs = stats.ctimeMs = stats.isDirectory() ? dirTime : time;
          return stats;
        },
      };
      const compiler = new Compiler({ root: tmp, translator, fileSystem });
      compiler.compileSync("page.marko");
      assert.deepEqual(await compiler.project.revalidate(), []);
      time++;
      assert.deepEqual(await compiler.project.revalidate(), [
        path.join(tmp, "page.marko"),
      ]);
      compiler.compileSync("page.marko");
      write({ "page.style.css": "" });
      dirTime++;
      assert.deepEqual(await compiler.project.revalidate(), [
        path.join(tmp, "page.marko"),
      ]);
    });

    it("revalidates against the disk", async () => {
      write({ "tags/child.marko": counter, "page.marko": "<child/>\n" });
      const page = path.join(tmp, "page.marko");
      const child = path.join(tmp, "tags/child.marko");
      const marko = new Compiler({ translator, root: tmp });
      await marko.compile(page);
      assert.deepEqual(await marko.project.revalidate(), []);
      fs.writeFileSync(child, counter + "\n");
      const changed = new Date(1000);
      fs.utimesSync(child, changed, changed);
      // The template changed, and those that read it.
      assert.deepEqual(
        (await marko.project.revalidate()).sort(),
        [page, child].sort(),
      );
    });

    it("reads nothing again for an entry until a change is reported", async () => {
      write({
        // Also looks for a template that is not there.
        "src/tags/tag-a.marko": 'import Gone from "./gone.marko";\n<tag-b/>\n',
        "src/tags/tag-b.marko": "<div/>\n",
        "src/page.marko": "<tag-a/>\n",
      });
      const reads = [];
      const fileSystem = {
        statSync: (file) => (reads.push(file), fs.statSync(file)),
        readFileSync: (file, encoding) => (
          reads.push(file),
          fs.readFileSync(file, encoding)
        ),
        readdirSync: (dir) => (reads.push(dir), fs.readdirSync(dir)),
      };
      const marko = new Compiler({ translator, root: tmp, fileSystem });
      const page = path.join(tmp, "src/page.marko");
      const clientEntry = async () =>
        (await marko.compile(page, { source: "<tag-a/>\n", entry: "client" }))
          .code;
      assert.doesNotMatch(await clientEntry(), /tag-b/);
      // Unreported, so the analysis cached with the page stands.
      write({
        "src/tags/tag-b.marko":
          "<let/x=1/>\n<button onClick() { x++ }>${x}</button>\n",
      });
      reads.length = 0;
      assert.doesNotMatch(await clientEntry(), /tag-b/);
      assert.deepEqual(reads, []);
      // Reported, it marks itself and the page stale through tag-a, whose analysis
      // read it.
      assert.deepEqual(
        (await marko.project.invalidate("src/tags/tag-b.marko"))
          .map((f) => path.relative(tmp, f))
          .sort(),
        ["src/page.marko", "src/tags/tag-a.marko", "src/tags/tag-b.marko"],
      );
      assert.match(await clientEntry(), /"\.\/tags\/tag-b\.marko"/);
    });

    it("retries a missing legacy import when the file appears", () => {
      const page = path.join(tmp, "page.marko");
      const cache = new Map();
      const reads = [];
      function readChild(program) {
        const file = program.hub.file;
        if (file.opts.filename === page)
          reads.push(loadFileForImport(file, "./child.marko")?.code);
      }
      const translator = {
        taglibs: [],
        tagDiscoveryDirs: [],
        analyze: { Program: readChild },
        translate: { Program: readChild },
      };
      const compile = () => legacy("", page, { cache, translator });
      compile();
      compile();
      assert.deepEqual(reads, [undefined, undefined, undefined]);
      reads.length = 0;
      write({ "child.marko": "child" });
      compile();
      assert.deepEqual(reads, ["child", "child"]);
    });

    it("checks supplied source on each compile of the same filename", () => {
      const compiler = new Compiler({ translator });
      const compile = (source) =>
        compiler.compileSync(filename, { source }).code;
      assert.match(compile("<div>one</div>"), /one/);
      assert.match(compile("<div>two</div>"), /two/);
    });

    it("reuses an analysis until told what it read changed", async () => {
      write({
        "marko.json": JSON.stringify({ "<child>": { template: "./a.marko" } }),
        "a.marko": counter,
        "b.marko": counter,
        "page.marko": "<child/>\n",
      });
      const marko = new Compiler({ translator, root: tmp });
      const imports = async () =>
        (await marko.compile("page.marko")).code.match(/"\.\/[ab]\.marko"/g);
      assert.deepEqual(await imports(), ['"./a.marko"']);
      write({
        "marko.json": JSON.stringify({ "<child>": { template: "./b.marko" } }),
      });
      assert.deepEqual(await imports(), ['"./a.marko"']);
      // The template page's analysis loaded reads it too.
      assert.deepEqual((await marko.project.invalidate("marko.json")).sort(), [
        path.join(tmp, "a.marko"),
        path.join(tmp, "page.marko"),
      ]);
      assert.deepEqual(await imports(), ['"./b.marko"']);
    });

    describe("an install", () => {
      const kit = {
        "package.json": '{"name":"app","dependencies":{"ui-kit":"*"}}',
        "page.marko": "<kit-card/>\n",
        "node_modules/ui-kit/package.json": '{"name":"ui-kit"}',
        "node_modules/ui-kit/marko.json": '{"tags-dir":"./tags"}',
        "node_modules/ui-kit/tags/kit-card.marko": "<div/>",
      };
      const badge = { "node_modules/ui-kit/tags/kit-badge.marko": "<span/>" };
      const all = (...files) =>
        files.map((file) => path.join(tmp, file)).sort();

      for (const reported of [
        "pnpm-lock.yaml",
        "node_modules/.package-lock.json",
        "node_modules/ui-kit/tags/kit-badge.marko",
      ]) {
        it(`is reported by ${reported}, for every template to compile again`, async () => {
          write({ ...kit, "waiting.marko": "<kit-badge/>\n" });
          const marko = new Compiler({ translator, root: tmp });
          await marko.compile("page.marko");
          await assert.rejects(marko.compile("waiting.marko"), /kit-badge/);
          write(badge);
          assert.deepEqual(
            (await marko.project.invalidate(reported)).sort(),
            all(
              "node_modules/ui-kit/tags/kit-card.marko",
              "page.marko",
              "waiting.marko",
            ),
          );
          await marko.compile("waiting.marko");
        });
      }

      it("retries installed templates whose analysis failed", async () => {
        const file = "node_modules/ui-kit/tags/kit-card.marko";
        write({ ...kit, [file]: "<div>" });
        const compiler = new Compiler({ root: tmp, translator });
        assert.throws(() => compiler.compileSync(file), CompileError);
        write(kit);
        assert.deepEqual(
          await compiler.project.invalidate("pnpm-lock.yaml"),
          all(file),
        );
        compiler.compileSync(file);
      });

      it("checks only lockfile metadata even on a coarse clock", async () => {
        const lock = "pnpm-lock.yaml";
        const filename = path.join(tmp, lock);
        write({ [lock]: "v1" });
        let ino = 1;
        let reads = 0;
        const project = new Project({
          root: tmp,
          translator,
          fileSystem: {
            ...fs,
            statSync(file) {
              const stat = fs.statSync(file);
              if (file === filename) {
                stat.mtimeMs = stat.ctimeMs = 1000;
                stat.ino = ino;
              }
              return stat;
            },
            readFileSync(file, encoding) {
              if (file === filename) reads++;
              return fs.readFileSync(file, encoding);
            },
          },
        });
        const lookup = project.lookup(".");
        await project.revalidate();
        assert.equal(project.lookup("."), lookup);
        write({ [lock]: "v10" });
        await project.revalidate();
        const resized = project.lookup(".");
        assert.notEqual(resized, lookup);
        ino++;
        await project.revalidate();
        assert.notEqual(project.lookup("."), resized);
        assert.equal(reads, 0);
      });

      it("is not a tool writing its own files in node_modules", async () => {
        write(kit);
        const marko = new Compiler({ translator, root: tmp });
        await marko.compile("page.marko");
        const lookup = marko.project.lookup(".");
        write(badge);
        assert.deepEqual(
          await marko.project.invalidate("node_modules/.cache/tool/state.json"),
          [],
        );
        assert.equal(marko.project.lookup("."), lookup);
      });

      it("is noticed by a check of the disk, by what it writes", async () => {
        write(kit);
        const marko = new Compiler({ translator, root: tmp });
        await marko.compile("page.marko");
        // Before the first check, as a host that only checks between builds makes it.
        write({ ...badge, "package-lock.json": "{}" });
        assert.deepEqual(
          (await marko.project.revalidate()).sort(),
          all("node_modules/ui-kit/tags/kit-card.marko", "page.marko"),
        );
        assert.ok(marko.project.lookup(".").get("kit-badge"));
        await marko.compile("page.marko");
        assert.deepEqual(await marko.project.revalidate(), []);
      });
    });

    it("starts over for an install, and leaves what another compiler read", async () => {
      write({ "tags/child.marko": counter, "page.marko": "<child/>\n" });
      const page = path.join(tmp, "page.marko");
      const a = new Compiler({ translator, root: tmp });
      const b = new Compiler({ translator, root: tmp });
      await a.compile(page);
      await b.compile(page);
      assert.deepEqual(
        (await a.project.invalidate("package-lock.json")).sort(),
        [page, path.join(tmp, "tags/child.marko")].sort(),
      );
      assert.deepEqual(await a.project.invalidate("tags/child.marko"), []);
      assert.deepEqual(
        (await b.project.invalidate("tags/child.marko")).sort(),
        [page, path.join(tmp, "tags/child.marko")].sort(),
      );
    });

    it("clears Babel's path and scope caches once its compile ends", async () => {
      const before = traverse.cache.path;
      await new Compiler({ translator }).compile(filename, { source: counter });
      assert.notEqual(traverse.cache.path, before);
    });

    it("keeps each compiler's analysis to itself", async () => {
      write({ "page.marko": counter });
      const page = path.join(tmp, "page.marko");
      const dev = new Compiler({ translator, optimize: false });
      const prod = new Compiler({ translator, optimize: true });
      const a = (await dev.compile(page, { output: "dom" })).code;
      const b = (await prod.compile(page, { output: "dom" })).code;
      assert.notEqual(a, b);
      assert.equal((await dev.compile(page, { output: "dom" })).code, a);
    });

    it("loads its own taglibs, which no other compiler sees", async () => {
      write({ "scoped.marko": counter, "page.marko": "<scoped-tag/>\n" });
      const template = path.join(tmp, "scoped.marko");
      const page = path.join(tmp, "page.marko");
      const scoped = new Compiler({
        translator,
        root: tmp,
        taglibs: [
          [path.join(tmp, "marko.json"), { "<scoped-tag>": { template } }],
        ],
      });
      assert.match((await scoped.compile(page)).code, /"\.\/scoped\.marko"/);
      await assert.rejects(
        new Compiler({ translator, root: tmp }).compile(page),
        /scoped-tag/,
      );
    });

    it("resolves a tag as a template finds it, with its own taglibs", async () => {
      write({
        "tags/my-card.marko": "<div/>\n",
        "src/page.marko": "<my-card/>\n",
        "own.marko": "<span/>\n",
      });
      const marko = new Compiler({
        translator,
        root: tmp,
        taglibs: [
          [
            path.join(tmp, "marko.json"),
            { "<own-tag>": { template: "./own.marko" } },
          ],
        ],
      });
      assert.equal(
        tagFile(marko, "src/page.marko", "my-card"),
        path.join(tmp, "tags/my-card.marko"),
      );
      assert.equal(
        tagFile(marko, "src/page.marko", "own-tag"),
        path.join(tmp, "own.marko"),
      );
      assert.equal(tagFile(marko, "src/page.marko", "no-such-tag"), undefined);
      // Gone once its removal is reported.
      fs.rmSync(path.join(tmp, "tags/my-card.marko"));
      await marko.project.invalidate("tags/my-card.marko");
      assert.equal(tagFile(marko, "src/page.marko", "my-card"), undefined);
    });

    for (const method of ["invalidate", "revalidate"]) {
      it(
        method +
          " tracks configured files, imported definitions and empty discovery roots",
        async () => {
          const options = { root: tmp, translator, taglibs: ["./custom.json"] };
          const project = new Project(options);
          const lookup = () => project.lookup("src");
          const update = async (file) => {
            await project[method](file);
            const current = lookup();
            assert.equal(
              current.digest,
              new Project(options).lookup("src").digest,
            );
            return current;
          };
          write({
            "a.marko": "<div/>",
            "b.marko": "<span/>",
            "src/page.marko": "<card/>",
          });
          const missing = lookup();
          assert.ok(missing.error);
          const definition = (name) =>
            JSON.stringify({ "<card>": { template: "./" + name + ".marko" } });
          write({ "custom.json": definition("a") });
          const a = await update("custom.json");
          assert.equal(a.get("card").template, path.join(tmp, "a.marko"));
          const files = [];
          forEachDependency(a.dependencies, (file) => files.push(file));
          assert.ok(files.includes(path.join(tmp, "custom.json")));
          const compiler = new Compiler(project);
          assert.match(compiler.compileSync("src/page.marko").code, /a\.marko/);
          write({
            "custom.json": '{"taglib-imports":["./extra.json"]}',
            "extra.json": definition("b"),
          });
          const b = await update("custom.json");
          assert.notEqual(a.digest, b.digest);
          assert.match(compiler.compileSync("src/page.marko").code, /b\.marko/);
          write({ "extra.json": definition("a") });
          assert.equal(
            (await update("extra.json")).get("card").template,
            path.join(tmp, "a.marko"),
          );
          fs.mkdirSync(path.join(tmp, "tags"));
          const empty = await update("tags");
          fs.rmdirSync(path.join(tmp, "tags"));
          assert.notEqual((await update("tags")).digest, empty.digest);
        },
      );
    }

    it("keeps installed tag digests independent of lookup order and refreshes them on install", () => {
      const ui = "node_modules/ui";
      const options = { root: tmp, translator };
      write({
        "package.json": '{"name":"app","dependencies":{"ui":"*"}}',
        [ui + "/package.json"]: '{"name":"ui"}',
        [ui + "/marko.json"]: '{"tags-dir":"./tags"}',
        [ui + "/tags/card/index.marko"]: "<div/>",
        [ui + "/tags/card/marko-tag.json"]: '{"types":"first"}',
      });
      const project = new Project(options);
      const before = project.lookup(ui).digest;
      const consumer = project.lookup(".");
      assert.equal(consumer.digest, new Project(options).lookup(".").digest);
      assert.equal(
        consumer.importFor("page.marko", "card"),
        "ui/tags/card/index.marko",
      );
      write({ [ui + "/tags/card/marko-tag.json"]: '{"types":"second"}' });
      reinstall(project);
      assert.equal(project.lookup(".").get("card").types, "second");
      assert.notEqual(project.lookup(ui).digest, before);
    });

    it("includes the package alias in the digest even at one real path", async () => {
      const dir = "node_modules/.pnpm/ui/node_modules/ui";
      write({
        [dir + "/marko.json"]: '{"<card>":{"template":"./x.marko"}}',
        [dir + "/x.marko"]: "<div/>",
      });
      const project = new Project({ root: tmp, translator });
      const digests = new Set();
      for (const alias of ["first", "second"]) {
        fs.symlinkSync(
          path.join(tmp, dir),
          path.join(tmp, "node_modules", alias),
          "junction",
        );
        write({
          "package.json": JSON.stringify({
            name: "app",
            dependencies: { [alias]: "*" },
          }),
        });
        await project.invalidate("package.json");
        const lookup = project.lookup(".");
        assert.equal(
          lookup.importFor("page.marko", "card"),
          alias + "/x.marko",
        );
        digests.add(lookup.digest);
      }
      assert.equal(digests.size, 2);
    });

    it("reads explicit taglib files again after clearing caches", () => {
      write({
        "a.marko": "<div/>",
        "b.marko": "<span/>",
        "custom.json": '{ "<card>": { "template": "./a.marko" } }',
      });
      const compiler = new Compiler({
        translator,
        root: tmp,
        taglibs: ["./custom.json"],
      });
      assert.equal(
        tagFile(compiler, "page.marko", "card"),
        path.join(tmp, "a.marko"),
      );
      write({ "custom.json": '{ "<card>": { "template": "./b.marko" } }' });
      reinstall(compiler.project);
      assert.equal(
        tagFile(compiler, "page.marko", "card"),
        path.join(tmp, "b.marko"),
      );
    });

    it("preserves lookup identity when the project moves as a unit", () => {
      write({
        "a/package.json": "{}",
        "a/marko.json": JSON.stringify({
          "<card>": "./card.json",
          "<missing>": "./missing.json",
        }),
        "a/card.json": JSON.stringify({ template: "./card.marko" }),
        "a/card.marko": "<div/>",
        "a/tags/link.marko": "<a/>",
      });
      const digest = (dir) =>
        new Project({ root: path.join(tmp, dir), translator }).lookup("src")
          .digest;
      const before = digest("a");
      fs.renameSync(path.join(tmp, "a"), path.join(tmp, "b"));
      assert.equal(digest("b"), before);
    });

    it("digests what a folder's tag lookup concluded, the same whatever tags were used first or its folders list", async () => {
      write({
        "marko.json": JSON.stringify({
          "<tag-a>": "./tag-a.json",
          "<tag-b>": "./tag-b.json",
          "<hooked>": { template: "./a.marko", transform: "./transform.js" },
        }),
        "tag-a.json": '{ "template": "./a.marko" }',
        "tag-b.json": '{ "template": "./b.marko" }',
        "transform.js": "module.exports = {};\n",
        "a.marko": "<div/>\n",
        "b.marko": "<div/>\n",
        "tags/card/index.marko": "<div/>\n",
        // Two that fail to load, which a listing may give in either order.
        "tags/broken-a/marko-tag.json": "{ BAD",
        "tags/broken-b/marko-tag.json": "{ BAD",
        // Loads the hook of the tag it uses.
        "src/a.marko": "<tag-a/>\n<hooked/>\n",
        "src/b.marko": "<tag-b/>\n<card/>\n",
      });
      const alone = new Compiler({ translator, root: tmp });
      await alone.compile("src/a.marko");
      const after = new Compiler({ translator, root: tmp });
      await after.compile("src/b.marko");
      await after.compile("src/a.marko");
      const fresh = new Compiler({ translator, root: tmp });
      const { digest, dependencies } = fresh.project.lookup("src");
      // What it read, each tag in reach loaded, though none was used.
      const read = [];
      forEachDependency(dependencies, (file) => read.push(file));
      assert.ok(read.includes(path.join(tmp, "tag-b.json")), read.join());
      assert.equal(alone.project.lookup("src").digest, digest);
      assert.equal(after.project.lookup("src").digest, digest);
    });

    it("can fingerprint versioned installs without listing their tags", () => {
      const install = (name, version) => JSON.stringify({ name, version });
      const manifest = "node_modules/kit/package.json";
      write({
        "package.json": JSON.stringify({
          name: "app",
          dependencies: { kit: "*", local: "*" },
        }),
        [manifest]: install("kit", "1.0.0"),
        "node_modules/kit/marko.json": '{"tags-dir":"./tags"}',
        "node_modules/kit/tags/card.marko": "<div/>",
        "local/package.json": install("local", "1.0.0"),
        "local/marko.json": '{"tags-dir":"./tags"}',
        "local/tags/badge.marko": "<div/>",
      });
      fs.symlinkSync(
        path.join(tmp, "local"),
        path.join(tmp, "node_modules/local"),
        "dir",
      );
      const kit = path.join(tmp, "node_modules/kit/tags");
      let listings = 0;
      const fileSystem = {
        ...fs,
        readdirSync(dir) {
          if (dir === kit) listings++;
          return fs.readdirSync(dir);
        },
      };
      const options = { root: tmp, translator, fileSystem };
      const project = new Project({ ...options, immutablePackages: true });
      const digest = () => project.lookup(".").digest;
      const first = digest();
      assert.equal(listings, 0);
      assert.equal(
        project.lookup(".").get("card").template,
        path.join(kit, "card.marko"),
      );
      assert.equal(digest(), first);
      assert.equal(listings, 1);
      write({ [manifest]: install("kit", "2.0.0") });
      reinstall(project);
      const updated = digest();
      assert.notEqual(updated, first);
      write({ "local/tags/other.marko": "<div/>" });
      reinstall(project);
      const linked = digest();
      assert.notEqual(linked, updated);
      assert.equal(listings, 1);
      const exact = new Project(options).lookup(".").digest;
      write({ "node_modules/kit/tags/added.marko": "<div/>" });
      reinstall(project);
      assert.equal(digest(), linked);
      assert.notEqual(new Project(options).lookup(".").digest, exact);
      write({ [manifest]: install("kit") });
      reinstall(project);
      digest();
      assert.equal(listings, 4);
    });

    it("changes a folder's lookup digest only with its taglibs' files and the tags they find", async () => {
      write({
        "package.json": '{ "name": "app" }',
        // One naming a JSON file that is missing, which only a compile using it reports.
        "marko.json": JSON.stringify({
          "<entry-tag>": "./entry-tag.json",
          "<inline-tag>": { template: "./inline.marko" },
          "<gone>": "./gone.json",
        }),
        "entry-tag.json": '{ "template": "./entry.marko" }',
        "entry.marko": "<div/>\n",
        "tags/card/index.marko": "<div/>\n",
        "tags/card/marko-tag.json": "{}",
        "src/page.marko": "<card/>\n",
      });
      const marko = new Compiler({ translator, root: tmp });
      const lookup = () => marko.project.lookup("src").digest;
      const change = async (files) => {
        write(files);
        await marko.project.invalidate(Object.keys(files));
        return lookup();
      };
      const remove = async (rel) => {
        fs.rmSync(path.join(tmp, rel), { recursive: true });
        await marko.project.invalidate(rel);
        return lookup();
      };
      const initial = lookup();
      const inline = await change({ "inline.marko": "<div/>" });
      assert.notEqual(inline, initial);
      assert.equal(await remove("inline.marko"), initial);
      assert.notEqual(await remove("entry.marko"), initial);
      assert.equal(await change({ "entry.marko": "<span/>" }), initial);
      // A template's content, files in a tags dir that are no tag, what of the
      // package.json names no dependency, and a marko.json adding nothing.
      assert.equal(
        await change({
          "tags/card/index.marko": "<span/>\n",
          "tags/README.md": "",
          "src/util.js": "",
          "package.json": '{ "name": "app", "scripts": { "build": "vite" } }',
          "src/marko.json": "{}",
        }),
        initial,
      );
      // A marko.json adding only a hook, of each kind.
      for (const kind of ["migrate", "transform", "translate"]) {
        assert.notEqual(
          await change({ "src/marko.json": `{ "${kind}": "./hook.js" }` }),
          initial,
          kind,
        );
      }
      assert.equal(await change({ "src/marko.json": "{}" }), initial);
      // A tag added and removed: in a tags dir, or by a marko-tag.json alone.
      const tagged = await change({ "tags/badge.marko": "<b/>\n" });
      assert.notEqual(tagged, initial);
      assert.equal(await remove("tags/badge.marko"), initial);
      assert.notEqual(
        await change({ "tags/thing/marko-tag.json": "{}" }),
        initial,
      );
      assert.equal(await remove("tags/thing"), initial);
      // The template a tag directory is found by, its marko-tag.json, and a JSON file an entry names.
      fs.renameSync(
        path.join(tmp, "tags/card/index.marko"),
        path.join(tmp, "tags/card/card.marko"),
      );
      await marko.project.invalidate([
        "tags/card/index.marko",
        "tags/card/card.marko",
      ]);
      const renamed = lookup();
      assert.notEqual(renamed, initial);
      const described = await change({
        "tags/card/marko-tag.json":
          '{ "parse-options": { "statement": true } }',
      });
      assert.notEqual(described, renamed);
      const entry = await change({
        "entry-tag.json": '{ "template": "./entry.marko", "html": false }',
      });
      assert.notEqual(entry, described);
      // A tags dir where there was none, though it holds no tag.
      fs.mkdirSync(path.join(tmp, "src/tags"));
      await marko.project.invalidate("src/tags");
      const discovered = lookup();
      assert.notEqual(discovered, entry);
      // A tags-dir in place of discovery, with a tag.
      write({ "src/lib/extra.marko": "<i/>\n" });
      assert.notEqual(
        await change({ "src/marko.json": '{ "tags-dir": "./lib" }' }),
        discovered,
      );
      // A tag that fails to load, by its text past where it fails, and a marko.json that does.
      const loaded = lookup();
      const failing = " ".repeat(100);
      const broken = await change({
        "tags/broken/marko-tag.json": `{ BAD${failing}a`,
      });
      assert.notEqual(broken, loaded);
      assert.notEqual(
        await change({ "tags/broken/marko-tag.json": `{ BAD${failing}b` }),
        broken,
      );
      assert.equal(await remove("tags/broken"), loaded);
      assert.notEqual(await change({ "marko.json": "{ BAD" }), loaded);
    });

    it("resolves tags and hashes the lookup independently of directory order", () => {
      write({
        "tags/a.marko": "",
        "tags/b.marko": "",
        "tags/first/card.marko": "",
        "tags/second/card.marko": "",
        "tags/first/link/index.marko": "",
        "tags/second/link/index.marko": "",
        "components/row/renderer.js": "",
        "components/row/renderer.ts": "",
        "components/item/item.renderer.js": "",
        "components/item/item.renderer.ts": "",
      });
      const lookup = (reverse) =>
        new Project({
          root: tmp,
          translator: classTranslator,
          fileSystem: {
            ...fs,
            readdirSync(dir) {
              const entries = fs.readdirSync(dir).sort();
              return reverse ? entries.reverse() : entries;
            },
          },
        }).lookup(".");
      const a = lookup(false);
      const b = lookup(true);
      for (const tags of [a, b]) {
        assert.equal(
          tags.get("card").template,
          path.join(tmp, "tags/first/card.marko"),
        );
        assert.equal(
          tags.get("link").template,
          path.join(tmp, "tags/first/link/index.marko"),
        );
        assert.equal(
          tags.get("row").renderer,
          path.join(tmp, "components/row/renderer.js"),
        );
        assert.equal(
          tags.get("item").renderer,
          path.join(tmp, "components/item/item.renderer.js"),
        );
      }
      assert.equal(a.digest, b.digest);
    });

    it("hashes a parent's taglibs once for every folder below it", async () => {
      const folders = [];
      for (let i = 0; i < 20; i++) folders.push(`src/page-${i}`);
      const files = {
        "marko.json": '{ "<entry-tag>": { "template": "./entry.marko" } }',
        "entry.marko": "",
      };
      // Each with a tag of its own, so a layer of its own.
      for (const folder of folders) files[`${folder}/tags/own.marko`] = "";
      write(files);
      const marko = new Compiler({ translator, root: tmp });
      const config = "marko.json";
      const { update } = Hash.prototype;
      let hashed = 0;
      Hash.prototype.update = function (s) {
        if (s === config) hashed++;
        return update.call(this, s);
      };
      try {
        const digests = new Set(
          folders.map((f) => marko.project.lookup(f).digest),
        );
        assert.equal(digests.size, folders.length);
      } finally {
        Hash.prototype.update = update;
      }
      assert.equal(hashed, 1);
    });

    it("changes a class API lookup's digest with what its marko.json declares, and the file defining a tag", async () => {
      write({
        "marko.json": '{ "<my-tag>": { "template": "./my-tag.marko" } }',
        "my-tag.marko": "<div/>\n",
        "components/my-comp/renderer.js": "",
      });
      const marko = new Compiler({ translator: classTranslator, root: tmp });
      const initial = marko.project.lookup(".").digest;
      write({
        "marko.json":
          '{ "<my-tag>": { "template": "./my-tag.marko", "@size": "string" } }',
      });
      await marko.project.invalidate("marko.json");
      const declared = marko.project.lookup(".").digest;
      assert.notEqual(declared, initial);
      fs.renameSync(
        path.join(tmp, "components/my-comp/renderer.js"),
        path.join(tmp, "components/my-comp/index.js"),
      );
      await marko.project.invalidate([
        "components/my-comp/renderer.js",
        "components/my-comp/index.js",
      ]);
      assert.notEqual(marko.project.lookup(".").digest, declared);

      write({ "marko.json": '{ "<my-tag>": { "renderer": "./render" } }' });
      await marko.project.invalidate("marko.json");
      const unresolved = marko.project.lookup(".").digest;
      write({ "render.js": "" });
      await marko.project.invalidate("render.js");
      assert.notEqual(marko.project.lookup(".").digest, unresolved);
    });

    it("changes a folder's lookup digest with an installed taglib's marko.json, and where it is installed", async () => {
      // A dependency linked from a store, as pnpm installs it.
      const store = (version) => ({
        [`node_modules/.pnpm/ui-kit@${version}/node_modules/ui-kit/package.json`]:
          '{ "name": "ui-kit" }',
        [`node_modules/.pnpm/ui-kit@${version}/node_modules/ui-kit/marko.json`]:
          '{ "<kit-badge>": { "template": "./badge.marko" } }',
      });
      write({
        "package.json": '{ "name": "app", "dependencies": { "ui-kit": "*" } }',
        "marko.json": '{ "taglib-imports": ["icons/marko.json"] }',
        ...store("1.0.0"),
        ...store("1.0.1"),
        "node_modules/icons/package.json": '{ "name": "icons" }',
        "node_modules/icons/marko.json":
          '{ "<icon>": { "template": "./icon.marko" } }',
      });
      const link = (version) => {
        fs.rmSync(path.join(tmp, "node_modules/ui-kit"), { force: true });
        fs.symlinkSync(
          path.join(
            tmp,
            `node_modules/.pnpm/ui-kit@${version}/node_modules/ui-kit`,
          ),
          path.join(tmp, "node_modules/ui-kit"),
          "dir",
        );
      };
      link("1.0.0");
      const marko = new Compiler({ translator, root: tmp });
      // Each change as an install makes it, reported by its lockfile.
      const install = (files) => {
        write(files);
        reinstall(marko.project);
        return marko.project.lookup("src").digest;
      };
      const initial = install({});
      const dependency = install({
        "node_modules/.pnpm/ui-kit@1.0.0/node_modules/ui-kit/marko.json":
          '{ "<kit-card>": { "template": "./card.marko" } }',
      });
      assert.notEqual(dependency, initial);
      const imported = install({
        "node_modules/icons/marko.json":
          '{ "<logo>": { "template": "./logo.marko" } }',
      });
      assert.notEqual(imported, dependency);
      // An upgrade leaving its marko.json as it was.
      write({
        "node_modules/.pnpm/ui-kit@1.0.1/node_modules/ui-kit/marko.json":
          '{ "<kit-card>": { "template": "./card.marko" } }',
      });
      link("1.0.1");
      assert.notEqual(install({}), imported);
    });

    it("changes a folder's lookup digest with the version of the translator the compiler resolved, not of one it was given", async () => {
      const runtimeTags = createRequire(import.meta.url).resolve(
        "@marko/runtime-tags/translator",
      );
      write({
        // A package of its own, so no lookup of it reads a project's files.
        "shared/package.json": '{ "name": "shared" }',
      });
      // Projects installing `marko` at a version, whose translator gives it.
      for (const [project, version] of [
        ["a", "6.0.0"],
        ["b", "6.0.1"],
        ["c", "6.0.0"],
      ]) {
        write({
          [`${project}/package.json`]: '{ "dependencies": { "marko": "*" } }',
          [`${project}/node_modules/marko/package.json`]: JSON.stringify({
            name: "marko",
            version,
          }),
          [`${project}/node_modules/marko/translator.js`]: `module.exports = { ...require(${JSON.stringify(runtimeTags)}), version: require("./package.json").version };\n`,
        });
      }
      const shared = path.join(tmp, "shared");
      const lookup = (project, options) =>
        new Compiler({
          root: path.join(tmp, project),
          ...options,
        }).project.lookup(shared).digest;
      // Found through the project's package.json, or requested by name.
      for (const options of [{}, { translator: "marko/translator" }]) {
        assert.notEqual(lookup("a", options), lookup("b", options));
        assert.equal(lookup("a", options), lookup("c", options));
      }
      // The same after an install, which keeps the Compiler's translator.
      const marko = new Compiler({ root: path.join(tmp, "a") });
      const kept = marko.project.lookup(shared).digest;
      reinstall(marko.project);
      assert.equal(marko.project.lookup(shared).digest, kept);
      // One given as a module is the caller's own.
      assert.equal(
        lookup("a", { translator: { ...translator, version: "6.0.0" } }),
        lookup("a", { translator: { ...translator, version: "6.0.1" } }),
      );
    });

    it("takes a package's taglib by its name", async () => {
      write({
        // Not among the project's dependencies, so not found on its own.
        "node_modules/ui-kit/package.json":
          '{"name":"ui-kit","version":"1.0.0"}',
        "node_modules/ui-kit/marko.json":
          '{ "<kit-badge>": { "template": "./badge.marko" } }',
        "node_modules/ui-kit/badge.marko": "<span>kit</span>\n",
        "page.marko": "<kit-badge/>\n",
      });
      await assert.rejects(
        new Compiler({ translator, root: tmp }).compile("page.marko"),
        /kit-badge/,
      );
      const marko = new Compiler({
        translator,
        root: tmp,
        taglibs: ["ui-kit"],
      });
      assert.match(
        (await marko.compile("page.marko")).code,
        /ui-kit\/badge\.marko/,
      );
      write({
        "node_modules/ui-kit/marko.json":
          '{ "<kit-card>": { "template": "./badge.marko" } }',
      });
      reinstall(marko.project);
      assert.equal(
        tagFile(marko, "page.marko", "kit-card"),
        path.join(tmp, "node_modules/ui-kit/badge.marko"),
      );
      assert.throws(
        () => new Compiler({ translator, taglibs: { "./x": {} } }),
        /"taglibs" is a list of package names, taglib file paths and \[id, taglib\] pairs/,
      );
    });
  });
});

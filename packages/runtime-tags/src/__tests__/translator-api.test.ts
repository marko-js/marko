import * as assert from "assert/strict";
import fs from "fs";
import { createRequire } from "module";
import os from "os";
import path from "path";

import { decode } from "@jridgewell/sourcemap-codec";
import * as compiler from "@marko/compiler";
import { getTemplateId } from "@marko/compiler/babel-utils";

import { JOIN_REGISTER_PREFIX, SHELL_REGISTER_PREFIX } from "../common/meta";
import * as translator from "../translator";
import { allocateRegistrationId } from "../translator/util/resume-ids";

const require = createRequire(import.meta.url);

const baseConfig: compiler.Config = {
  translator,
  writeVersionComment: false,
  babelConfig: {
    babelrc: false,
    configFile: false,
    browserslistConfigFile: false,
  },
};

const fixture = (name: string) =>
  path.join(import.meta.dirname, "fixtures", name);

describe("runtime-tags/translator-api", () => {
  describe("getRuntimeEntryFiles", () => {
    for (const target of ["dom", "html"] as const) {
      it(`lists the ${target} features a template can import`, () => {
        const names = fs
          .globSync("**/*.feat.ts", {
            cwd: path.join(import.meta.dirname, "..", target),
          })
          .filter((file) => file !== "compat.feat.ts")
          .map((file) =>
            file.replaceAll(path.sep, "/").slice(0, -".feat.ts".length),
          )
          .sort();
        for (const optimize of [false, true]) {
          const runtime = `@marko/runtime-tags/${optimize ? "" : "debug/"}${target}`;
          assert.deepEqual(translator.getRuntimeEntryFiles(target, optimize), [
            runtime,
            ...names
              .filter((name) => !name.startsWith("patches/"))
              .map((name) => `${runtime}/${name}.feat`),
          ]);
          assert.deepEqual(
            translator.getRuntimeEntryFiles(target, optimize, true),
            [
              `${runtime}/patch`,
              runtime,
              ...names.map((name) => `${runtime}/${name}.feat`),
            ],
          );
        }
      });
    }

    it("returns the dom entries for every output but html", () => {
      assert.deepEqual(
        translator.getRuntimeEntryFiles("hydrate", true, true),
        translator.getRuntimeEntryFiles("dom", true, true),
      );
    });

    it("includes both runtimes for the interop translator", () => {
      const interop = require("marko/translator") as ReturnType<
        typeof import("../translator/interop").createInteropTranslator
      >;
      const entries = interop.getRuntimeEntryFiles("html", false);
      assert.ok(entries.includes("@marko/runtime-tags/debug/html"));
      assert.ok(entries.length > 1);
    });

    it("lists only the tags runtime for an interop patch build", () => {
      const interop = require("marko/translator") as ReturnType<
        typeof import("../translator/interop").createInteropTranslator
      >;
      for (const output of ["html", "dom"] as const) {
        assert.deepEqual(
          interop.getRuntimeEntryFiles(output, false, true),
          translator.getRuntimeEntryFiles(output, false, true),
        );
      }
    });
  });

  it("assigns the same resume ids in independent HTML and DOM builds", () => {
    const dir = fixture("assign-destructured-change-handler-shadowed");
    const filename = path.join(dir, "template.marko");
    function compile(output: "html" | "dom") {
      return compiler.compileFileSync(filename, {
        ...baseConfig,
        cache: new Map(),
        optimize: true,
        optimizeKnownTemplates: [path.join(dir, "tags/child.marko"), filename],
        output,
      }).code;
    }

    const html = Array.from(
      compile("html").matchAll(/_var\([^)]*?"([^"]+)"\);/g),
      (match) => match[1],
    );
    const dom = Array.from(
      compile("dom").matchAll(/_var_resume\("([^"]+)"/g),
      (match) => match[1],
    );
    assert.equal(html.length, 2);
    assert.notEqual(html[0], html[1]);
    assert.deepEqual(dom, html);
  });

  it("shares a global render with its effect without registering the tag variable twice", () => {
    const dir = fixture("patch-global-join-child-return");
    const filename = path.join(dir, "template.marko");
    function compile(output: "html" | "dom") {
      return compiler.compileFileSync(filename, {
        ...baseConfig,
        cache: new Map(),
        optimize: true,
        optimizeKnownTemplates: [filename, path.join(dir, "tags/child.marko")],
        patches: true,
        output,
      }).code;
    }

    const html = compile("html");
    const dom = compile("dom");
    const variable = /_var\([^)]*?"([^"]+)"\);/.exec(html)![1];
    assert.deepEqual(
      Array.from(dom.matchAll(/_var_resume\("([^"]+)"/g), (match) => match[1]),
      [variable],
    );
    const effect = /_fill_global_resume\("([^"]+)"/.exec(dom)![1];
    assert.equal(/_fill_global\("([^"]+)"/.exec(dom)![1], effect);
    assert.notEqual(effect, variable);
    assert.ok(
      Array.from(
        html.matchAll(/_script\([^,]+, "([^"]+)"/g),
        (match) => match[1],
      ).includes(effect),
    );
    const fill = /_patch_let\([^,]+, "([^"]+)"/.exec(html)![1];
    assert.equal(/_fill\("([^"]+)"/.exec(dom)![1], fill);
  });

  it("resets a return change handler's signal without a separate effect", () => {
    const filename = path.join(import.meta.dirname, "return-signal.marko");
    for (const patches of [false, true]) {
      const { code } = compiler.compileSync(
        "<return=input.value valueChange(v) { console.log(v, input.value, $signal) }/>",
        filename,
        {
          ...baseConfig,
          cache: new Map(),
          output: "dom",
          optimize: true,
          patches,
        },
      );
      assert.match(code, /\$signalReset\(/);
      assert.doesNotMatch(code, /_script(?:_patch)?\(/);
    }
  });

  it("rejects allocation during translation, even without an analysis visitor", () => {
    const filename = path.join(import.meta.dirname, "late.marko");
    assert.throws(
      () =>
        compiler.compileSync("", filename, {
          ...baseConfig,
          cache: new Map(),
          translator: {
            taglibs: [],
            tagDiscoveryDirs: [],
            translate: {
              Program() {
                allocateRegistrationId("content");
              },
            },
          },
        }),
      /Registration ids must be allocated during analysis/,
    );
  });

  it("keeps a template's ids apart from what a shell or a join registers under", () => {
    // `_panel.marko` can sit beside `panel.marko`, and a debug id starts with the path.
    const root = import.meta.dirname;
    for (const prefix of [SHELL_REGISTER_PREFIX, JOIN_REGISTER_PREFIX]) {
      const id = getTemplateId(
        { root },
        path.join(root, `${prefix}panel.marko`),
      );
      assert.ok(!id.startsWith(prefix), id);
    }
  });

  it("keeps style indexes separate from runtime ids and resume scripts", () => {
    const filename = path.join(import.meta.dirname, "style-and-effect.marko");
    for (const output of ["html", "dom"] as const) {
      for (const runtimeId of ["app", "app1"]) {
        let css = "";
        const { code } = compiler.compileSync(
          "<style>.button { color: ${input.color}; width: ${input.width} }</style><button onClick() { console.log(1) }/>",
          filename,
          {
            ...baseConfig,
            cache: new Map(),
            optimize: true,
            optimizeKnownTemplates: [filename],
            runtimeId,
            resolveVirtualDependency(_, dep) {
              css = dep.code;
              return dep.virtualPath;
            },
            output,
          },
        );
        const names = [`--${runtimeId}a`, `--${runtimeId}a1`];
        assert.deepEqual(css.match(/--\w+/g), names);
        assert.deepEqual(code.match(/--\w+/g), names);
        assert.match(code, /_script\([^)]*"a0"/);
      }
    }
  });

  it("uses a single CSS character for a generated dollar sign", () => {
    const filename = path.join(import.meta.dirname, "dollar.marko");
    const known = Array.from({ length: 52 }, (_, i) => `other-${i}.marko`);
    const { code, meta } = compiler.compileSync(
      "<style>.button { color: ${input.color} }</style>",
      filename,
      {
        ...baseConfig,
        cache: new Map(),
        optimize: true,
        optimizeKnownTemplates: [...known, filename],
        resolveVirtualDependency: (_, dep) => dep.virtualPath,
        output: "html",
      },
    );
    assert.equal(meta.id, "$");
    assert.match(code, /--M_-:/);
  });

  it("hashes registration indexes for files missing from the template list", () => {
    const filename = path.join(import.meta.dirname, "hashed.marko");
    const source =
      "<style>.a { color: ${input.color}; width: ${input.width} }</style><button onClick() { console.log(1) }/>";
    function compile(
      output: "html" | "dom",
      optimizeKnownTemplates?: string[],
    ) {
      const { code, meta } = compiler.compileSync(source, filename, {
        ...baseConfig,
        cache: new Map(),
        optimize: true,
        optimizeKnownTemplates,
        resolveVirtualDependency: (_, dep) => dep.virtualPath,
        output,
      });
      const id = /_script\([^)]*?"([^"]+)"/.exec(code)![1];
      assert.notEqual(id, meta.id);
      assert.match(id, /^[a-z$][\w$]{0,6}$/i);
      return { id, names: code.match(/--M_[\w-]+/g) };
    }

    const html = compile("html");
    assert.deepEqual(compile("dom", ["other.marko"]), html);
    assert.equal(new Set(html.names).size, 2);
    for (const name of html.names!) assert.ok(name.length <= "--M_".length + 7);
  });

  it("does not reserve resume ids for dropped content or its effects", () => {
    const filename = path.join(import.meta.dirname, "dropped.marko");
    const button = "<button onClick() { console.log(1) }/>";
    const options: compiler.Config = {
      ...baseConfig,
      cache: new Map(),
      optimize: true,
      optimizeKnownTemplates: [filename],
      output: "html",
    };
    const { code } = compiler.compileSync(
      `<define/Unused>${button}</define><if=input.show>${button}</if>`,
      filename,
      options,
    );
    // The live script is the first registration in the template.
    assert.match(code, /_script\([^,]+, "a0"\)/);
  });

  it("keeps a getter hoisted out of dropped content", () => {
    const filename = path.join(import.meta.dirname, "hoisted.marko");
    function compile(output: "html" | "dom") {
      return compiler.compileSync(
        "<define/Unused><div/el/></define><return=el/>",
        filename,
        {
          ...baseConfig,
          cache: new Map(),
          optimize: true,
          optimizeKnownTemplates: [filename],
          output,
        },
      ).code;
    }
    assert.match(compile("html"), /_hoist\([^,]+, "a0"\)/);
    assert.match(compile("dom"), /_hoist_resume\("a0",/);
  });

  it("numbers resume ids from the edited template when reusing the template list", () => {
    const filename = path.join(import.meta.dirname, "edited.marko");
    const options: compiler.Config = {
      ...baseConfig,
      cache: new Map(),
      optimize: true,
      optimizeKnownTemplates: [filename],
      output: "dom",
    };
    const button = "<button onClick() { console.log(1) }/>";
    compiler.compileSync(`<if=true>${button}</if>`, filename, options);
    const edited = compiler.compileSync(button, filename, options);
    const clean = compiler.compileSync(button, filename, {
      ...options,
      cache: new Map(),
      optimizeKnownTemplates: [filename],
    });
    assert.equal(edited.code, clean.code);
  });

  it("calls a tag named by its template's import through that import", () => {
    const { code } = compiler.compileSync(
      `import Card from "./tags/card.marko";\n<Card/>\n`,
      path.join(fixture("dynamic-tag-const-import-if"), "named.marko"),
      { ...baseConfig, cache: new Map(), output: "html" },
    );
    assert.equal(code.match(/ from "\.\/tags\/card\.marko"/g)?.length, 1, code);
  });

  // Fixture bundles strip comments, so only the compiled module shows them.
  it("drops open tag comments from the server output", () => {
    const { code } = compiler.compileSync(
      `<card /* open-tag-comment *//>
<card
  // open-tag-comment
/>
<\${input.tag} /* open-tag-comment *//>
<div /* open-tag-comment */><card/></div>
`,
      path.join(fixture("dynamic-tag-const-import-if"), "comments.marko"),
      { ...baseConfig, cache: new Map(), output: "html" },
    );
    assert.ok(!code.includes("open-tag-comment"), code);
  });

  it("records re-exports on the importer without changing the cached templates", () => {
    const dir = fixture("import-tag-re-exported-ternary");
    const config = { ...baseConfig, cache: new Map(), output: "dom" as const };
    const barrel = path.join(dir, "tags/barrel.marko");
    const more = path.join(dir, "tags/more.marko");
    const reads = (file: string) =>
      compiler.compileFileSync(file, config).meta.analyzedTags;

    assert.equal(reads(barrel), undefined);
    assert.equal(reads(more), undefined);
    assert.ok(reads(path.join(dir, "template.marko"))?.includes(more));
    assert.equal(reads(barrel), undefined);
    assert.equal(reads(more), undefined);
  });

  describe("re-exported tags", () => {
    let dir: string;
    const compileDom = (src: string) =>
      compiler.compileSync(src, path.join(dir, "template.marko"), {
        ...baseConfig,
        cache: new Map(),
        output: "dom",
      }).code;

    // Each package is linked to its realpath in a virtual store, as pnpm does.
    before(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), "marko-re-export-"));
      const addPackage = (name: string, exports?: object) => {
        const root = path.join(dir, "node_modules/.store", name);
        fs.mkdirSync(root, { recursive: true });
        fs.writeFileSync(
          path.join(root, "package.json"),
          JSON.stringify({ name, exports }),
        );
        fs.writeFileSync(path.join(root, "button.marko"), "<button/>\n");
        fs.writeFileSync(
          path.join(root, "index.marko"),
          `export { default as Button } from "./button.marko";\n`,
        );
        fs.symlinkSync(root, path.join(dir, "node_modules", name), "junction");
      };
      addPackage("ui");
      addPackage("ui-index-only", {
        "./index.marko": "./index.marko",
      });
      fs.writeFileSync(
        path.join(dir, "barrel.marko"),
        `export { default as Button } from "ui/button.marko";\n`,
      );
    });

    after(() => fs.rmSync(dir, { recursive: true, force: true }));

    for (const [kind, declaration] of [
      [
        "local binding",
        'import Other from "ui/button.marko";\nexport const Local = Other;\nexport { Local as Button };',
      ],
      ["namespace", 'export * as Button from "ui/index.marko";'],
      ["JavaScript export", 'export { Button } from "./other.js";'],
    ]) {
      it(`lets a ${kind} shadow a star export`, () => {
        fs.writeFileSync(
          path.join(dir, "local.marko"),
          `${declaration}\nexport * from "./barrel.marko";\n`,
        );
        const code = compileDom(
          `import { Button } from "./local.marko";\n<Button/>\n`,
        );
        assert.match(code, /_dynamic_tag/);
      });
    }

    it("imports the template by the package's name", () => {
      const code = compileDom(
        `import { Button } from "ui/index.marko";\n<Button/>\n`,
      );
      assert.match(code, / from "ui\/button\.marko"/);
    });

    it("imports a template re-exported from the package by its name", () => {
      const code = compileDom(
        `import { Button } from "./barrel.marko";\n<Button/>\n`,
      );
      assert.match(code, / from "ui\/button\.marko"/);
    });

    it("stays a dynamic tag when the package does not export the template", () => {
      const code = compileDom(
        `import { Button } from "ui-index-only/index.marko";\n<Button/>\n`,
      );
      assert.match(code, /_dynamic_tag/);
      assert.doesNotMatch(code, /button\.marko/);
    });
  });

  describe("style blocks with sourceMaps", () => {
    const styleSrc = `<style>\n  .foo { color: red }\n</style>\n<div class="foo"/>\n`;
    const compileWithSourceMaps = (sourceMaps: "both" | "inline" | true) => {
      const deps: { code: string; map?: unknown }[] = [];
      compiler.compileSync(
        styleSrc,
        path.join(import.meta.dirname, "tmp.marko"),
        {
          ...baseConfig,
          cache: new Map(),
          output: "html",
          sourceMaps,
          resolveVirtualDependency(_filename, dep) {
            deps.push(dep);
            return `./${dep.virtualPath}`;
          },
        },
      );
      return deps[0];
    };

    it("appends the map url and keeps the map with sourceMaps: both", () => {
      const dep = compileWithSourceMaps("both");
      assert.ok(dep.code.includes("sourceMappingURL=data:application/json"));
      assert.ok(dep.map);
    });

    it("appends only the inline map url with sourceMaps: inline", () => {
      const dep = compileWithSourceMaps("inline");
      assert.ok(dep.code.includes("sourceMappingURL=data:application/json"));
      assert.equal(dep.map, undefined);
    });

    it("keeps the map separate with sourceMaps: true", () => {
      const dep = compileWithSourceMaps(true);
      assert.ok(!dep.code.includes("sourceMappingURL"));
      assert.ok(dep.map);
    });

    it("maps the generated var() reference back to the source interpolation", () => {
      const src = `<style>\n  .foo { color: \${input.color} }\n</style>\n<div class="foo"/>\n`;
      const deps: { code: string; map?: { mappings: string } }[] = [];
      compiler.compileSync(src, path.join(import.meta.dirname, "tmp.marko"), {
        ...baseConfig,
        cache: new Map(),
        output: "html",
        sourceMaps: true,
        resolveVirtualDependency(_filename, dep) {
          deps.push(dep as (typeof deps)[number]);
          return `./${dep.virtualPath}`;
        },
      });

      const { code, map } = deps[0];
      const codeLines = code.split("\n");
      const genLine = codeLines.findIndex((line) => line.includes("var("));
      const genColumn = codeLines[genLine].indexOf("var(");
      const srcLine = src.split("\n").findIndex((line) => line.includes("${"));
      const srcColumn = src.split("\n")[srcLine].indexOf("${");

      const mapped = decode(map!.mappings)[genLine].find(
        ([, , line, column]) => line === srcLine && column === srcColumn,
      );
      assert.ok(
        mapped,
        "expected a mapping back to the `${...}` interpolation",
      );
      assert.equal(mapped[0], genColumn);
    });
  });

  describe("option validation", () => {
    it("compiles load imports eagerly when linkAssets is not configured", () => {
      for (const output of ["html", "dom"] as const) {
        const { code } = compiler.compileFileSync(
          fixture("lazy-tag/template.marko"),
          {
            ...baseConfig,
            cache: new Map(),
            output,
          },
        );
        assert.doesNotMatch(
          code,
          /load-tag|withLoadAssets|_load_template|import\(/,
          `${output} output should not include lazy loading machinery`,
        );
        assert.doesNotMatch(
          code,
          /with\s*\{\s*load/,
          `${output} output should strip the load import attribute`,
        );
        assert.match(
          code,
          /child\.marko/,
          `${output} output should still import the child template`,
        );
      }
    });

    it("requires linkAssets for the entry option", () => {
      assert.throws(
        () =>
          compiler.compileFileSync(fixture("basic-counter/template.marko"), {
            ...baseConfig,
            cache: new Map(),
            output: "html",
            entry: "page",
          } as compiler.Config),
        /The "entry" option requires the `linkAssets` compiler option to be configured\./,
      );
    });

    it("validates the runtimeId option", () => {
      for (const [runtimeId, error] of [
        [
          "123-bad",
          /Invalid runtimeId: .* The runtimeId must start with a letter or underscore and only contain letters, numbers, and underscores\./,
        ],
        ["$bad", /Invalid runtimeId/],
        ["constructor", /Invalid runtimeId: "constructor".*Object\.prototype/],
        ["__proto__", /Invalid runtimeId: "__proto__".*Object\.prototype/],
      ] as const) {
        assert.throws(
          () =>
            compiler.compileSync(
              "<div/>",
              path.join(import.meta.dirname, "tmp.marko"),
              {
                ...baseConfig,
                cache: new Map(),
                output: "html",
                runtimeId,
              },
            ),
          error,
        );
      }
    });
  });

  describe("embed determination", () => {
    const compileHTML = (src: string, linkAssets: boolean) =>
      compiler.compileSync(src, path.join(import.meta.dirname, "tmp.marko"), {
        ...baseConfig,
        cache: new Map(),
        output: "html",
        ...(linkAssets
          ? { linkAssets: { runtime: "asset-runtime", onAsset() {} } }
          : {}),
      }).code;

    // A template renders as an "embed" (with a randomized, non-idempotent render
    // id to avoid scope-id collisions between sibling renders) unless the third
    // `_template` argument marks it as a page. A non-page template is only an
    // embed for asset-linked builds; without `linkAssets` it stays deterministic.
    const isEmbed = (code: string) => !/\}, 1\);\s*$/.test(code.trimEnd());

    it("treats a non-page template as an embed only when linkAssets is set", () => {
      assert.equal(isEmbed(compileHTML("<div>Hello</div>", true)), true);
      assert.equal(isEmbed(compileHTML("<div>Hello</div>", false)), false);
    });

    it("starts a page for a hydrate entry without linkAssets", () => {
      const { code } = compiler.compileSync(
        "<let/n=0/><button onClick() { n++ }>${n}</button>",
        path.join(import.meta.dirname, "tmp.marko"),
        {
          ...baseConfig,
          cache: new Map(),
          output: "hydrate",
          resolveVirtualDependency: (_, dep) => dep.virtualPath,
        },
      );
      assert.match(code, /\binit\(\)/, code);
    });

    it("never treats a page (html/body/head) template as an embed", () => {
      const page = "<html><body><div>Hi</div></body></html>";
      assert.equal(isEmbed(compileHTML(page, true)), false);
      assert.equal(isEmbed(compileHTML(page, false)), false);
    });
  });

  describe("diagnostic branch coverage", () => {
    const compileError = (src: string) => {
      try {
        compiler.compileSync(src, path.join(import.meta.dirname, "tmp.marko"), {
          ...baseConfig,
          cache: new Map(),
          output: "html",
        });
      } catch (err) {
        return (err as Error).message;
      }
      return "";
    };

    it("tailors the `<for key=>` suggestion to the loop type", () => {
      assert.match(
        compileError("<for|k, v| in={ a: 1 } key=k>${k}</for>"),
        /keys items with the `by=` attribute.*`by=\(key, value\) => key`/s,
      );
      assert.match(
        compileError("<for|i| to=3 key=i>${i}</for>"),
        /keys items with the `by=` attribute.*`by=\(num\) => key`/s,
      );
    });

    it("only hints text syntax for concise-mode prose, not real tags", () => {
      // Angle-bracket tag with boolean attrs: no prose hint.
      const html = compileError("<Modal open/>");
      assert.match(html, /Unable to find entry point/);
      assert.doesNotMatch(html, /meant to be text/);
      // Concise word tag with a valued attribute: also not prose.
      assert.doesNotMatch(compileError("Foo bar=1"), /meant to be text/);
    });
  });

  describe("page entry", () => {
    let dir: string;
    beforeEach(() => {
      dir = fs.mkdtempSync(path.join(os.tmpdir(), "marko-page-entry-"));
    });
    afterEach(() => fs.rmSync(dir, { recursive: true, force: true }));

    const write = (files: Record<string, string>) => {
      for (const rel in files) {
        const file = path.join(dir, rel);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, files[rel]);
      }
    };
    // The Class API translator, which wraps this one with the interop.
    const compileInteropPage = (
      src: string,
      resolveVirtualDependency: compiler.Config["resolveVirtualDependency"],
    ) =>
      compiler.compileSync(src, path.join(dir, "page.marko"), {
        ...baseConfig,
        translator: require("marko/translator"),
        cache: new Map(),
        output: "dom",
        entry: "page",
        linkAssets: { runtime: "asset-runtime", onAsset() {} },
        resolveVirtualDependency,
      }).code;

    it("reuses the analyzed template id for entry wrappers", () => {
      const filename = path.join(dir, "entry.marko");
      for (const [output, entry] of [
        ["html", "page"],
        ["dom", "page"],
        ["dom", "load"],
      ] as const) {
        const { code, meta } = compiler.compileSync(
          "<button onClick() { console.log(1) }/>",
          filename,
          {
            ...baseConfig,
            cache: new Map(),
            output,
            entry,
            linkAssets: { runtime: "asset-runtime", onAsset() {} },
            optimize: true,
            optimizeKnownTemplates: [filename],
          },
        );
        const id = entry === "load" ? "_" + meta.id : meta.id;
        assert.ok(code.includes(JSON.stringify(id)), code);
      }
    });

    it("visits the children of a Class lazy-load entry, which the Class builder walks itself", () => {
      write({
        "components/child.marko": "<grandchild/>\n",
        "components/grandchild.marko": "class {\n  onMount() {}\n}\n<div/>\n",
      });
      const code = compiler.compileSync(
        "$ const x = 1;\n<child/>\n",
        path.join(dir, "page.marko"),
        {
          ...baseConfig,
          translator: require("marko/translator"),
          cache: new Map(),
          output: "dom",
          entry: "load",
          linkAssets: { runtime: "asset-runtime", onAsset() {} },
        },
      ).code;
      assert.match(code, /"\.\/components\/grandchild\.marko"/, code);
    });

    it("starts a page for a Class root with a Tags child", () => {
      write({
        "components/tag-a.marko":
          "<let/x=1/>\n<button onClick() { x++ }>${x}</button>\n",
      });
      let tagsEntry = "";
      compileInteropPage(
        "$ const x = 1;\n<tag-a/>\n<init-components/>\n",
        (_from, dep) => {
          if (dep.virtualPath.endsWith("-6.js")) tagsEntry = dep.code;
          return dep.virtualPath;
        },
      );
      assert.match(tagsEntry, /\binit\(\)/, tagsEntry);
    });

    it("imports a root once under the interop, however many templates reach it", () => {
      write({
        "tags/tag-a.marko":
          "<let/x=1/>\n<button onClick() { x++ }>${x}</button>\n",
        "tags/tag-b.marko": "<const/b=1/>\n<tag-a/>\n",
      });
      const code = compileInteropPage(
        "<const/a=1/>\n<tag-a/>\n<tag-b/>\n",
        null,
      );
      assert.equal(code.match(/"\.\/tags\/tag-a\.marko"/g)?.length, 1, code);
    });

    it("registers a split component once though the Class side loads its template through the entry", () => {
      // A renderer's templates, which no analysis loads, below a Tags root: one
      // is missing.
      write({
        "tags/tag-a.marko":
          "<let/x=1/>\n<button onClick() { x++ }>${x}</button>\n<class-host/>\n",
        "components/class-host/index.marko": "<div><legacy-x/></div>\n",
        "components/class-host/component-browser.js": "export default {};\n",
        "marko.json": '{ "<legacy-x>": { "renderer": "./legacy-x.js" } }',
        "legacy-x.js":
          'import X from "./lib/x/index.marko";\nimport "./lib/gone.marko";\nexport default (input, out) => X.render(input, out);\n',
        "lib/x/index.marko": "<span/>\n",
        "lib/x/component-browser.js": "export default {};\n",
      });
      let classEntry = "";
      compileInteropPage("<const/a=1/>\n<tag-a/>\n", (_from, dep) => {
        if (dep.virtualPath.endsWith("-5.js")) classEntry = dep.code;
        return dep.virtualPath;
      });
      assert.equal(
        classEntry.match(/"\.\/lib\/x\/component-browser\.js"/g)?.length,
        1,
        classEntry,
      );
    });

    it("links style imports in every style language by default", () => {
      const linked = [
        "./a.pcss",
        "./b.postcss",
        "./c.stylus",
        "./d.sss",
        "./e.css.ts",
        "./g.css",
      ];
      const { code } = compiler.compileSync(
        [...linked, "./h.ts", "./i.css?url"]
          .map((request) => `import "${request}";\n`)
          .join("") + "<div/>",
        path.join(import.meta.dirname, "tmp.marko"),
        {
          ...baseConfig,
          cache: new Map(),
          output: "dom",
          entry: "page",
          linkAssets: { runtime: "asset-runtime", onAsset() {} },
        },
      );
      assert.deepEqual(code.match(/(?<=import ")[^"]+/g), linked);
    });
  });
});

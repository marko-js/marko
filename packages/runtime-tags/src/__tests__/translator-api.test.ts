import * as assert from "assert/strict";
import fs from "fs";
import { createRequire } from "module";
import os from "os";
import path from "path";

import { decode } from "@jridgewell/sourcemap-codec";
import * as compiler from "@marko/compiler";

import * as translator from "../translator";
import { domRuntimeFeatures } from "../translator/util/runtime";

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
    it("returns the debug runtime entries when not optimized", () => {
      assert.deepEqual(translator.getRuntimeEntryFiles("html", false), [
        "@marko/runtime-tags/debug/html",
      ]);
      assert.deepEqual(translator.getRuntimeEntryFiles("dom", false), [
        "@marko/runtime-tags/debug/dom",
        ...domRuntimeFeatures.map(
          (feature) => `@marko/runtime-tags/debug/dom/${feature}.feat`,
        ),
      ]);
    });

    it("returns the optimized runtime entries when optimized", () => {
      assert.deepEqual(translator.getRuntimeEntryFiles("html", true), [
        "@marko/runtime-tags/html",
      ]);
      assert.deepEqual(translator.getRuntimeEntryFiles("dom", true), [
        "@marko/runtime-tags/dom",
        ...domRuntimeFeatures.map(
          (feature) => `@marko/runtime-tags/dom/${feature}.feat`,
        ),
      ]);
    });

    it("includes both runtimes for the interop translator", () => {
      const interop = require("marko/translator") as ReturnType<
        typeof import("../translator/interop").createInteropTranslator
      >;
      const entries = interop.getRuntimeEntryFiles("html", false);
      assert.ok(entries.includes("@marko/runtime-tags/debug/html"));
      assert.ok(entries.length > 1);
    });
  });

  it("normalizes a custom getTemplateId like a built-in id", () => {
    const { code } = compiler.compileSync(
      "<div/>",
      path.join(import.meta.dirname, "tmp.marko"),
      {
        ...baseConfig,
        cache: new Map(),
        output: "html",
        optimize: true,
        getTemplateId: () => 'my template;"id"',
      },
    );
    assert.ok(code.includes('"my%20template%3b%22id%22"'), code);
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

  describe("getStyleFile name handling", () => {
    const getStyleFile =
      require("../translator/util/get-style-file") as typeof import("../translator/util/get-style-file");
    const fakeFile = (filename: string, dirFiles: string[]) =>
      ({
        opts: { filename },
        markoOpts: {
          fileSystem: { readdirSync: () => dirFiles },
        },
      }) as never;

    it("matches a style file for an extension-less template name", () => {
      assert.equal(
        getStyleFile.default(fakeFile("/dir/widget", ["widget.style.css"])),
        "./widget.style.css",
      );
    });

    it("strips arc flags from the template name", () => {
      assert.equal(
        getStyleFile.default(
          fakeFile("/dir/widget[mobile].marko", ["widget.style.css"]),
        ),
        "./widget.style.css",
      );
    });

    it("returns undefined when no style file matches", () => {
      assert.equal(
        getStyleFile.default(fakeFile("/dir/widget.marko", ["other.css"])),
        undefined,
      );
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
      for (const runtimeId of ["123-bad", "$bad"]) {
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
          /Invalid runtimeId: .* The runtimeId must start with a letter or underscore and only contain letters, numbers, and underscores\./,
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

    it("never treats a page (html/body/head) template as an embed", () => {
      const page = "<html><body><div>Hi</div></body></html>";
      assert.equal(isEmbed(compileHTML(page, true)), false);
      assert.equal(isEmbed(compileHTML(page, false)), false);
    });
  });

  describe("camelCase style key warning", () => {
    const warnings = (src: string) =>
      (
        compiler.compileSync(src, path.join(import.meta.dirname, "tmp.marko"), {
          ...baseConfig,
          cache: new Map(),
          output: "html",
        }).meta.diagnostics ?? []
      )
        .filter((d) => d.type === "warning")
        .map((d) => d.label);

    it("warns on a camelCased style object key and suggests kebab-case", () => {
      const [label, ...rest] = warnings(
        '<div style={ backgroundColor: "red" }>Hi</div>',
      );
      assert.equal(rest.length, 0);
      assert.match(label, /`backgroundColor` is not a CSS property name/);
      assert.match(label, /`background-color`/);
    });

    it("warns for camelCase keys inside a style array and vendor prefixes", () => {
      assert.match(
        warnings(
          '<div style=["display:block", { marginRight: 16 }]>Hi</div>',
        )[0],
        /`margin-right`/,
      );
      assert.match(
        warnings('<div style={ WebkitTransform: "scale(2)" }>Hi</div>')[0],
        /`-webkit-transform`/,
      );
      // The Microsoft `ms` prefix is lowercase, so it needs the leading dash added.
      assert.match(
        warnings('<div style={ msFlexAlign: "center" }>Hi</div>')[0],
        /`-ms-flex-align`/,
      );
    });

    it("does not warn on kebab-case keys, custom properties, or computed keys", () => {
      assert.equal(
        warnings('<div style={ "background-color": "red" }>Hi</div>').length,
        0,
      );
      assert.equal(
        warnings('<div style={ "--fooBar": "1px" }>Hi</div>').length,
        0,
      );
      assert.equal(warnings('<div style={ color: "red" }>Hi</div>').length, 0);
      assert.equal(
        warnings('<let/k="color"><div style={ [k]: "red" }>Hi</div>').length,
        0,
      );
      assert.equal(
        warnings('<div style="background-color: red">Hi</div>').length,
        0,
      );
      assert.equal(warnings('<div style={ 0: "1px" }>Hi</div>').length, 0);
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

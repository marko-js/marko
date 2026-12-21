import assert from "assert/strict";
import path from "node:path";

import { compileSync } from "@marko/compiler";
import {
  findAttributeTags,
  findParentTag,
  getMacroIdentifier,
  getMacroIdentifierForName,
  getTemplateId,
} from "@marko/compiler/babel-utils";
import * as marko from "marko/translator";

const filename = path.join(import.meta.dirname, "tags.marko");

// A translator is visitors plus taglibs, so borrowing Marko's taglibs gives
// real tag definitions -- `<if>` only counts as control flow through one --
// while these visitors do the looking.
const run = (src, { onTransform, onTranslate } = {}) => {
  const seen = [];
  // Babel rejects a visitor that returns anything, so swallow what these give.
  const visit = (fn) =>
    fn && {
      MarkoTag(tag) {
        fn(tag, seen);
      },
    };
  compileSync(src, filename, {
    output: "html",
    translator: {
      taglibs: marko.taglibs,
      tagDiscoveryDirs: [],
      version: "0.0.0",
      transform: visit(onTransform),
      translate: {
        ...visit(onTranslate),
        // Nothing above translates Marko nodes, so drop them before codegen.
        Program: {
          exit(program) {
            program.node.body = [];
          },
        },
      },
    },
  });
  return seen;
};

const named = (tag, name) => tag.node.name.value === name;

describe("compiler/babel-utils tags", () => {
  describe("findAttributeTags", () => {
    it("collects the attribute tags of a tag", () => {
      const [found] = run("<layout>\n  <@header>hi</@header>\n</layout>\n", {
        onTransform: (tag, seen) =>
          named(tag, "layout") &&
          seen.push(findAttributeTags(tag).map((p) => p.node.name.value)),
      });
      assert.deepEqual(found, ["@header"]);
    });

    it("reaches through a control flow tag", () => {
      const [found] = run(
        "<layout>\n  <@header>hi</@header>\n  <if(x)>\n    <@footer>f</@footer>\n  </if>\n</layout>\n",
        {
          onTransform: (tag, seen) =>
            named(tag, "layout") &&
            seen.push(findAttributeTags(tag).map((p) => p.node.name.value)),
        },
      );
      assert.deepEqual(found, ["@header", "@footer"]);
    });
  });

  describe("findParentTag", () => {
    it("finds the tag a nested one sits under", () => {
      const [found] = run("<div>\n  <span/>\n</div>\n", {
        onTransform: (tag, seen) =>
          named(tag, "span") && seen.push(findParentTag(tag)?.node.name.value),
      });
      assert.equal(found, "div");
    });

    it("finds nothing above a top level tag", () => {
      const [found] = run("<div/>\n", {
        onTransform: (tag, seen) => seen.push(findParentTag(tag)),
      });
      assert.equal(found, undefined);
    });
  });

  describe("macro identifiers", () => {
    const outsideTranslate = /can only be called during the translate phase/;

    it("refuses getMacroIdentifierForName before translate", () =>
      assert.throws(
        () =>
          run("<div/>\n", {
            onTransform: (tag) => getMacroIdentifierForName(tag, "greet"),
          }),
        outsideTranslate,
      ));

    it("refuses getMacroIdentifier before translate", () =>
      assert.throws(
        () => run("<div/>\n", { onTransform: getMacroIdentifier }),
        outsideTranslate,
      ));

    it("refuses a tag that references no macro", () =>
      assert.throws(
        () => run("<div/>\n", { onTranslate: getMacroIdentifier }),
        /called on non macro referencing tag/,
      ));

    it("refuses a macro that was never registered", () =>
      assert.throws(
        () =>
          run("<div/>\n", {
            onTranslate: (tag) => getMacroIdentifierForName(tag, "greet"),
          }),
        /was not registered via the 'registerMacro' api/,
      ));
  });

  describe("getTemplateId", () => {
    it("gives a property-name id to a path whose hash digest is otherwise negative", () =>
      assert.match(
        getTemplateId(
          { optimize: true, root: import.meta.dirname },
          path.join(import.meta.dirname, "t3764440.marko"),
        ),
        /^[a-z$][\w$]*$/i,
      ));

    it("gives known templates distinct property names without digits", () => {
      const known = Array.from({ length: 3000 }, (_, i) =>
        path.join(import.meta.dirname, `known-${i}.marko`),
      );
      const opts = { optimize: true, optimizeKnownTemplates: known };
      const ids = new Set();
      for (const template of known) {
        ids.add(getTemplateId(opts, template));
      }
      assert.equal(ids.size, known.length);
      for (const id of ids) assert.match(id, /^[a-z$][a-z$_]*$/i);
    });

    it("uses the supplied registration index regardless of call order", () => {
      const opts = { optimize: true, optimizeKnownTemplates: [filename] };
      assert.equal(getTemplateId(opts, filename, 12), "a12");
      assert.equal(getTemplateId(opts, filename, 0), "a0");
      assert.equal(getTemplateId(opts, filename), "a");
    });

    it("appends a translator's index to the normalized path in debug builds", () => {
      const request = path.join(import.meta.dirname, "a b=c!.marko");
      const opts = {
        root: import.meta.dirname,
        optimizeKnownTemplates: [request],
      };
      assert.equal(getTemplateId(opts, request, 0), "a%20b%3dc%21.marko_0");
    });

    it("separates a path from its index when hashing an unlisted template", () => {
      const opts = {
        root: import.meta.dirname,
        optimize: true,
        optimizeKnownTemplates: [filename],
      };
      const id = getTemplateId(
        opts,
        path.join(import.meta.dirname, "foo.marko"),
        12,
      );
      // Separate hash updates read each string backwards. An index can
      // otherwise run into the leading digits of the path.
      assert.notEqual(
        id,
        getTemplateId(opts, path.join(import.meta.dirname, "2foo.marko"), 1),
      );
      assert.notEqual(
        id,
        getTemplateId(opts, path.join(import.meta.dirname, "foo.marko12")),
      );
    });
  });
});

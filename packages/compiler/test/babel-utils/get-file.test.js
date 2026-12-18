import assert from "assert/strict";
import path from "path";

import { compileSync } from "@marko/compiler";
import { getFile, getProgram } from "@marko/compiler/babel-utils";
import {
  createFileState,
  isTranslating,
} from "@marko/compiler/internal/translator";

import { compile } from "../../src/util/compile-file";

// `getFile`/`getProgram` read module state that only a running compilation
// sets, so a plugin reaching for either outside one has to be told.
const OUTSIDE = /outside of a compilation/;

describe("compiler/babel-utils getFile", () => {
  it("reports that there is no file outside a compilation", () =>
    assert.throws(getFile, OUTSIDE));

  it("reports that there is no program outside a compilation", () =>
    assert.throws(getProgram, OUTSIDE));

  it("resolves both while a compilation is running", () => {
    let file;
    let program;
    compileSync("<div/>", path.join(import.meta.dirname, "probe.marko"), {
      code: false,
      customOption: "from the host",
      translator: {
        analyze: {
          Program() {
            file = getFile();
            assert.equal(file.markoOpts.customOption, "from the host");
            program = getProgram();
          },
        },
        translate: {},
        taglibs: [],
        tagDiscoveryDirs: [],
      },
    });
    assert.ok(file);
    assert.equal(program, file.path);
  });

  it("scopes state to one analysis or output and releases it even on failure", () => {
    const files = [];
    const getState = createFileState((file) => {
      files.push(file);
      return { translating: isTranslating() };
    });
    const otherState = createFileState(() => ({}));
    const outputs = new Set();
    const filename = path.join(import.meta.dirname, "state.marko");
    let fail = false;
    const options = {
      code: false,
      cache: new Map(),
      translator: {
        taglibs: [],
        tagDiscoveryDirs: [],
        analyze: {
          Program() {
            const state = getState();
            assert.equal(state.translating, false);
            assert.equal(state, getState());
            assert.notEqual(state, otherState());
          },
        },
        translate: {
          Program() {
            const state = getState();
            assert.equal(state.translating, true);
            outputs.add(state);
            if (fail) throw new Error("translation failed");
          },
        },
      },
    };
    compileSync("", filename, options);
    compileSync("", filename, options);
    fail = true;
    assert.throws(
      () => compileSync("", filename, options),
      /translation failed/,
    );
    assert.equal(files.length, 4);
    assert.equal(outputs.size, 3);
    for (const file of files) {
      assert.equal(file[compile], undefined);
      assert.equal(file.markoOpts, undefined);
    }
    assert.throws(getState, OUTSIDE);
  });
});

import assert from "assert/strict";

import * as parser from "@marko/compiler/internal/babel/parser";
import * as types from "@marko/compiler/types";

describe("compiler/internal/babel/parser", () => {
  it("gives the compiler's VISITOR_KEYS, Marko's node types too", () => {
    // Re-exported here; the published build inlines the same keys as data.
    assert.deepEqual(parser.VISITOR_KEYS, types.VISITOR_KEYS);
    assert.deepEqual(parser.VISITOR_KEYS.MarkoTag, types.VISITOR_KEYS.MarkoTag);
  });
});

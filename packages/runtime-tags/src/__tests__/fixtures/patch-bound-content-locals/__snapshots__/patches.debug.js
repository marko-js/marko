// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/shell#4 !#childScope/0>packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/tags/list.marko/effect#0;/ b%c&b;<button>copy</button><!><!><!>`
{
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/tags/list.marko/fill/items#1": {
          content: _(["BranchScopes:#text/1"], "packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/content#1", 1, {
            item_text: "b"
          }),
          *[(_.a = [{
            content: _(["BranchScopes:#text/1"], "packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/content#1", 1, {
              item_text: "c"
            })
          }], Symbol.iterator)]() {
            yield this;
            yield* _.a
          }
        }
      }
    }
  }]
}
;BgI

// PATCH holding BgI
{
  "PatchBranch:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/shell#4", {
    "PatchChild:#childScope/0": {
      "PatchSetupValues:": {
        "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/tags/list.marko/fill/items#1": {
          content: _(["BranchScopes:#text/1"], "packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/content#1", 1, {
            item_text: "d"
          }),
          *[(_.a = [{
            content: _(["BranchScopes:#text/1"], "packages/runtime-tags/src/__tests__/fixtures/patch-bound-content-locals/template.marko/content#1", 1, {
              item_text: "e"
            })
          }], Symbol.iterator)]() {
            yield this;
            yield* _.a
          }
        }
      }
    }
  }]
}

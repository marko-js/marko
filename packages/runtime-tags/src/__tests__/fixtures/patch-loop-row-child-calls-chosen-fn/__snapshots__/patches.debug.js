// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/shell#2;/ b&;<output></output>`
{
  "PatchMarkedWrite:input_title": "b",
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/shell#2", 1, {
    "PatchChild:#childScope/0": {
      "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/tags/label-view.marko/effect/input#0",
      "PatchMarkedWrite:input": {
        get: _.b = _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/fn/$low#1")
      }
    }
  }, 2, {
    "PatchChild:#childScope/0": {
      "PatchEffect:": _.a,
      "PatchMarkedWrite:input": {
        get: _.b
      }
    }
  }]
}
;BgI

// PATCH holding BgI
{
  "PatchMarkedWrite:input_title": "b",
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/shell#2", 2, {
    "PatchChild:#childScope/0": {
      "PatchEffect:": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/tags/label-view.marko/effect/input#0",
      "PatchMarkedWrite:input": {
        get: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/fn/$up#0")
      }
    }
  }, 3, {
    "PatchChild:#childScope/0": {
      "PatchEffect:": _.a,
      "PatchMarkedWrite:input": {
        get: _([], "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-child-calls-chosen-fn/template.marko/fn/$low#1")
      }
    }
  }]
}

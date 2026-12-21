// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko; ;<pre></pre>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko/shell#2;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko/shell#2", "a", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko/effect/input_fn#0",
      "PatchBind:input_fn": _.c = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko/fn/$fn#0"
    }
  }, "b", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b,
      "PatchBind:input_fn": _.c
    }
  }]
}
;BwU

// PATCH holding BwU
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko/shell#2", "a", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko/effect/input_fn#0",
      "PatchBind:input_fn": _.c = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko/fn/$fn#0"
    }
  }, "b", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b,
      "PatchBind:input_fn": _.c
    }
  }, "c", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b,
      "PatchBind:input_fn": _.c
    }
  }]
}

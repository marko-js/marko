// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko; ;<pre></pre>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko_1*shell;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["a", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko_0_input_fn#3",
      "PatchBind:input_fn": _.c = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko_1/fn"
    }
  }, "b", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b,
      "PatchBind:input_fn": _.c
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko_1*shell"]
}
;BwU

// PATCH holding BwU
{
  "PatchLoop:#text/0": ["a", {
    "PatchMarkedWrite:item_x": 1,
    "PatchDynamicTag:#text/0": _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko",
    "PatchChild:BranchScopes:#text/0": {
      "PatchEffect:": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/tags/child.marko_0_input_fn#3",
      "PatchBind:input_fn": _.c = "^packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko_1/fn"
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
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-loop-row-dynamic-tag-fn-chosen-by-row-value/template.marko_1*shell"]
}

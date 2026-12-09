// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_2*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_3*shell;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_1*shell;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["x", {
    "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_2*content",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["a", {
        "PatchMarkedWrite:item_label": "A2",
        "PatchBind:label": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_3/label",
        "PatchText:#text/0": "A2"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_3*shell"]
    }
  }, "y", {
    "PatchDynamicTag:#text/0": 0
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_1*shell"]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#text/0": ["w", {
    "PatchDynamicTag:#text/0": _.a = "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_2*content",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["c", {
        "PatchMarkedWrite:item_label": "C3",
        "PatchBind:label": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_3/label",
        "PatchText:#text/0": "C3"
      }, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_3*shell"]
    }
  }, "x", {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["a", {
        "PatchMarkedWrite:item_label": "A3",
        "PatchBind:label": _.b,
        "PatchText:#text/0": "A3"
      }, _.c]
    }
  }, "y", {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["b", {
        "PatchMarkedWrite:item_label": "B3",
        "PatchBind:label": _.b,
        "PatchText:#text/0": "B3"
      }, _.c]
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko_1*shell"]
}

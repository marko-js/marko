// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/content#2`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#6;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#4;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#4", "x", {
    "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/content#2",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#6", "a", {
        "PatchMarkedWrite:item_label": "A2",
        "PatchBind:label": "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/fn/$label#0",
        "PatchText:#text/0": "A2"
      }]
    }
  }, "y", {
    "PatchDynamicTag:#text/0": 0
  }]
}
;CQ4

// PATCH holding CQ4
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#4", "w", {
    "PatchDynamicTag:#text/0": _.a = "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/content#2",
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/shell#6", "c", {
        "PatchMarkedWrite:item_label": "C3",
        "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-registered-content/template.marko/fn/$label#0",
        "PatchText:#text/0": "C3"
      }]
    }
  }, "x", {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": [_.b, "a", {
        "PatchMarkedWrite:item_label": "A3",
        "PatchBind:label": _.c,
        "PatchText:#text/0": "A3"
      }]
    }
  }, "y", {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchLoop:#text/0": [_.b, "b", {
        "PatchMarkedWrite:item_label": "B3",
        "PatchBind:label": _.c,
        "PatchText:#text/0": "B3"
      }]
    }
  }]
}

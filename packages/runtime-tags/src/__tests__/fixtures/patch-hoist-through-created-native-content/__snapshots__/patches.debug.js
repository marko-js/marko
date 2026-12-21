// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/content#2;b%=ClosureScopes:2;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/shell#5;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/shell#4; ;<div></div>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/shell#4", "w", {
    "PatchAttrContent:#div/0": _.a = "^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/content#2",
    "PatchChild:BranchScopes:#div/0": {
      "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/shell#5", "c", {
        "PatchMarkedWrite:item_label": "C2",
        "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-native-content/template.marko/fn/$label#0",
        "PatchText:#text/0": "C2"
      }]
    }
  }, "x", {
    "PatchAttrContent:#div/0": _.a,
    "PatchChild:BranchScopes:#div/0": {
      "PatchLoop:#text/0": [_.b, "a", {
        "PatchMarkedWrite:item_label": "A2",
        "PatchBind:label": _.c,
        "PatchText:#text/0": "A2"
      }]
    }
  }]
}
;CQ4

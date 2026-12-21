// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/content#2;b%=ClosureScopes:2;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#5;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#4;/D%l&;<div><!></div>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#4", "w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/content#2",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#5", "c", {
          "PatchMarkedWrite:item_label": "C2",
          "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/fn/$label#0",
          "PatchText:#text/0": "C2"
        }]
      }
    }
  }, "x", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b, "a", {
          "PatchMarkedWrite:item_label": "A2",
          "PatchBind:label": _.c,
          "PatchText:#text/0": "A2"
        }]
      }
    }
  }]
}
;Cxw

// PATCH holding Cxw
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#4", "v", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/content#2",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/shell#5", "d", {
          "PatchMarkedWrite:item_label": "D3",
          "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko/fn/$label#0",
          "PatchText:#text/0": "D3"
        }]
      }
    }
  }, "w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b, "c", {
          "PatchMarkedWrite:item_label": "C3",
          "PatchBind:label": _.c,
          "PatchText:#text/0": "C3"
        }]
      }
    }
  }]
}

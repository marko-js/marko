// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_2*content;b%=ClosureScopes:2;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_3*shell;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_1*shell;/D%l&;<div><!></div>`]
{
  "PatchLoop:#text/0": ["w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_2*content",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["c", {
          "PatchMarkedWrite:item_label": "C2",
          "PatchBind:label": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_3/label",
          "PatchText:#text/0": "C2"
        }, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_3*shell"]
      }
    }
  }, "x", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["a", {
          "PatchMarkedWrite:item_label": "A2",
          "PatchBind:label": _.b,
          "PatchText:#text/0": "A2"
        }, _.c]
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_1*shell"]
}
;Cxw

// PATCH holding Cxw
{
  "PatchLoop:#text/0": ["v", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_2*content",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["d", {
          "PatchMarkedWrite:item_label": "D3",
          "PatchBind:label": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_3/label",
          "PatchText:#text/0": "D3"
        }, _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_3*shell"]
      }
    }
  }, "w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["c", {
          "PatchMarkedWrite:item_label": "C3",
          "PatchBind:label": _.b,
          "PatchText:#text/0": "C3"
        }, _.c]
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body/template.marko_1*shell"]
}

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/small.marko;D%;<div class=small><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/content#2;b%=ClosureScopes:2;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/shell#5;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/big.marko;D%;<div class=big><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/shell#4;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/shell#4", "w", {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/small.marko", _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/content#2"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": _.b = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/content#2",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/shell#5", "c", {
          "PatchMarkedWrite:item_label": "C2",
          "PatchBind:label": _.d = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko/fn/$label#0",
          "PatchText:#text/0": "C2"
        }]
      }
    }
  }, "x", {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/big.marko", _.a],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": _.b,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.c, "a", {
          "PatchMarkedWrite:item_label": "A2",
          "PatchBind:label": _.d,
          "PatchText:#text/0": "A2"
        }]
      }
    }
  }]
}
;DTs

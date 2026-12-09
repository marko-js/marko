// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/small.marko;D%;<div class=small><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_2*content;b%=ClosureScopes:2;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_3*shell;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/big.marko;D%;<div class=big><!></div>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_1*shell;b%;<!><!><!>`]
{
  "PatchLoop:#text/0": ["w", {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/small.marko", _.a = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_2*content"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": _.b = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_2*content",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["c", {
          "PatchMarkedWrite:item_label": "C2",
          "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_3/label",
          "PatchText:#text/0": "C2"
        }, _.d = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_3*shell"]
      }
    }
  }, "x", {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/tags/big.marko", _.a],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": _.b,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": ["a", {
          "PatchMarkedWrite:item_label": "A2",
          "PatchBind:label": _.c,
          "PatchText:#text/0": "A2"
        }, _.d]
      }
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-dynamic-template-body/template.marko_1*shell"]
}
;DTs

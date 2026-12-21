// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/content#2;b%=ClosureScopes:4;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#9;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#8;/D%l&;<div><!></div>`]
{
  "PatchBranch:#text/0": [, {
    "PatchText:#text/0": 2
  }],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#8", "w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/content#2",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#9", "c", {
          "PatchMarkedWrite:item_label": "C2",
          "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/fn/$label#0",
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
;D2Q

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/content#2;b%=ClosureScopes:4;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#9;D ;<span> </span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#8;/D%l&;<div><!></div>`]
{
  "PatchBranch:#text/0": [, {
    "PatchText:#text/0": 2
  }, 1],
  "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#8", "w", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/content#2",
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/shell#9", "c", {
          "PatchMarkedWrite:item_label": "C3",
          "PatchBind:label": _.c = "packages/runtime-tags/src/__tests__/fixtures/patch-hoist-through-created-tag-body-after-rejection/template.marko/fn/$label#0",
          "PatchText:#text/0": "C3"
        }]
      }
    }
  }, "x", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchLoop:#text/0": [_.b, "a", {
          "PatchMarkedWrite:item_label": "A3",
          "PatchBind:label": _.c,
          "PatchText:#text/0": "A3"
        }]
      }
    }
  }]
}
;D2Q

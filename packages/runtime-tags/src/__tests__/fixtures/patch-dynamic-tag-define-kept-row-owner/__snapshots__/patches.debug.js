// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/content#4`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/content#1 packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/subscribe/n#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/shell#10;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/shell#7;b%;<!><!><!>`]
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/content#4",
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "y",
      "PatchBranch:#text/1": [_.b = "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/shell#10", {
        "PatchDynamicTag:#text/0": _.c = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/content#1",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "c"
        }
      }]
    }
  }, {
    "PatchDynamicTag:#text/0": _.a,
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "z",
      "PatchBranch:#text/1": [_.b, {
        "PatchDynamicTag:#text/0": _.c,
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "c"
        }
      }]
    }
  }]
}
;Cx4

// PATCH holding Cx4
{
  "PatchLoop:#text/2": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/shell#7", {
    "PatchDynamicTag:#text/0": [">span", "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-define-kept-row-owner/template.marko/content#1", {
      label: "z"
    }],
    "PatchChild:BranchScopes:#text/0": {
      "PatchChild:BranchScopes:#span/0": {
        "PatchText:#text/0": "d"
      }
    }
  }]
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for-server-only/tags/card.marko !;b%;<!><!><!>`
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for-server-only/tags/card.marko",
  "PatchChild:BranchScopes:#text/0": {
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for-server-only/tags/card.marko/fill/items#0": ["a", "b"]
    }
  }
}
;BAA

// PATCH holding BAA
{
  "PatchDynamicTag:#text/0": [">div", 0, {
    items: "a"
  }]
}

// PATCH holding BAA
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for-server-only/tags/card.marko",
  "PatchChild:BranchScopes:#text/0": {
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for-server-only/tags/card.marko/fill/items#0": ["c"]
    }
  }
}

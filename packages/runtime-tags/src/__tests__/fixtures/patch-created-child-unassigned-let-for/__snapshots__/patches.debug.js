// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for/tags/card.marko !;b%;<!><!><!>`
{
  "PatchDynamicTag:#text/2": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for/tags/card.marko",
  "PatchChild:BranchScopes:#text/2": {
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for/tags/card.marko/fill/items#0": ["a", "b"]
    }
  }
}
;BAA

// PATCH holding BAA
{
  "PatchDynamicTag:#text/2": [">div", 0, {
    items: "a"
  }]
}

// PATCH holding BAA
{
  "PatchDynamicTag:#text/2": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for/tags/card.marko",
  "PatchChild:BranchScopes:#text/2": {
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-for/tags/card.marko/fill/items#0": ["c"]
    }
  }
}

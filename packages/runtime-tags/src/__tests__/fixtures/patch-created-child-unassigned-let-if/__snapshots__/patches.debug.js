// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko !;b%;<!><!><!>`
{
  "PatchDynamicTag:#text/2": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko",
  "PatchChild:BranchScopes:#text/2": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko/setup/input_n#1": "input_n",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko/fill/n#0": 1
    },
    "PatchMarkedWrite:input_n": 1
  }
}
;BAA

// PATCH holding BAA
{
  "PatchDynamicTag:#text/2": [">div", 0, {
    n: 1
  }]
}

// PATCH holding BAA
{
  "PatchDynamicTag:#text/2": "packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko",
  "PatchChild:BranchScopes:#text/2": {
    "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko/setup/input_n#1": "input_n",
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-created-child-unassigned-let-if/tags/card.marko/fill/n#0": 2
    },
    "PatchMarkedWrite:input_n": 2
  }
}

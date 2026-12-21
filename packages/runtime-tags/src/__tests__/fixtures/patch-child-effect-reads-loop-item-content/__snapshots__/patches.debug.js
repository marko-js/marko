// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/template.marko/content#0`
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "c"
      },
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/tags/shows.marko/effect/input_content#0",
      "PatchMarkedWrite:input_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/template.marko/content#0", 1, {
        x: "c"
      })
    }
  }
}
;CAM

// PATCH holding CAM
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "e"
      },
      "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/tags/shows.marko/effect/input_content#0",
      "PatchMarkedWrite:input_content": _([], "packages/runtime-tags/src/__tests__/fixtures/patch-child-effect-reads-loop-item-content/template.marko/content#0", 1, {
        x: "e"
      })
    }
  }
}

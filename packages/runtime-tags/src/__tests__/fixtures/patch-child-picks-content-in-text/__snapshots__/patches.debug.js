// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-child-picks-content-in-text/template.marko/content#3 packages/runtime-tags/src/__tests__/fixtures/patch-child-picks-content-in-text/template.marko/subscribe/s#4`
{
  "PatchChild:#childScope/1": {
    "PatchText:#text/0": "t",
    "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-child-picks-content-in-text/template.marko/content#3"
  }
}
;CAM

// PATCH holding CAM
`packages/runtime-tags/src/__tests__/fixtures/patch-child-picks-content-in-text/template.marko/content#1`
{
  "PatchChild:#childScope/1": {
    "PatchText:#text/0": "u",
    "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-child-picks-content-in-text/template.marko/content#1",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "y"
    }
  }
}
;CQw

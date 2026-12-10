// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-attr-tag-content-switched-by-if/template.marko_2*content,Goodbye`
{
  "PatchChild:#childScope/0": {
    "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-attr-tag-content-switched-by-if/template.marko_2*content",
    "PatchText:#text/1": 2
  }
}
;CAM

// PATCH holding CAM
`packages/runtime-tags/src/__tests__/fixtures/patch-attr-tag-content-switched-by-if/template.marko_1*content;b%;Hello <!>`
{
  "PatchChild:#childScope/0": {
    "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-attr-tag-content-switched-by-if/template.marko_1*content",
    "PatchChild:BranchScopes:#text/0": {
      "PatchText:#text/0": "c"
    },
    "PatchText:#text/1": 1
  }
}
;CQw

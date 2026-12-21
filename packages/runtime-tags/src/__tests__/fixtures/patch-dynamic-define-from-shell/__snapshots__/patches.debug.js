// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-define-from-shell/template.marko/content#0 !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-define-from-shell/template.marko/effect#1`
{
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-define-from-shell/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:user_name": "TWO",
    "PatchText:#text/0": "TWO",
    "PatchChild:#childScope/1": {
      "PatchText:#text/0": "CityTWO"
    }
  }
}
;CAI

// PATCH holding CAI
{
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-define-from-shell/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:user_name": "THREE",
    "PatchText:#text/0": "THREE",
    "PatchChild:#childScope/1": {
      "PatchText:#text/0": "CityTHREE"
    }
  }
}

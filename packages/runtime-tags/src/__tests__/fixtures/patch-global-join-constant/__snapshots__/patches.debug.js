// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/content#0 #childScope/0>!packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/effect#1`
{
  "$global:": {
    suffix: "b"
  },
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "2b"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/fill/count#5": 0
    }
  }
}
;BAE

// PATCH holding BAE
{
  "$global:": {
    suffix: "c"
  },
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "3c"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-constant/template.marko/fill/count#5": 0
    }
  }
}

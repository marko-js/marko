// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/content#0 #childScope/0>!packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/effect#1`
{
  "$global:": {
    suffix: "b"
  },
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:value": 1,
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/subscribe/value#3"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/setup/value+y#7": "^value"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/fill/count#5": 0
    }
  }
}
;BAE

// PATCH holding BAE
{
  "$global:": {
    suffix: "c"
  },
  "PatchDynamicTag:#text/0": "^packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/content#0",
  "PatchChild:BranchScopes:#text/0": {
    "PatchMarkedWrite:value": 5,
    "PatchChild:#childScope/0": {
      "PatchSetup:": {
        "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/subscribe/value#3"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/setup/value+y#7": "^value"
    },
    "PatchSetupValues:": {
      "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-global-join-unfillable-created/template.marko/fill/count#5": 0
    }
  }
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/content#1 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/effect/err#2`
{
  "$global:": {
    label: "g1"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/content#1", {
    "PatchMarkedWrite:err": new Error("x"),
    "PatchText:#text/0": "g1",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/global/$global_label#4"
    }
  }]
}
;ByI

// PATCH holding ByI
{
  "$global:": {
    label: "g2"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/content#1", {
    "PatchMarkedWrite:err": new Error("x"),
    "PatchText:#text/0": "g2",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko/global/$global_label#4"
    }
  }]
}

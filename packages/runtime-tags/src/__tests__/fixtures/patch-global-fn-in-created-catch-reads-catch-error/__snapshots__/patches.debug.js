// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/content#2`
{
  "$global:": {
    brand: "q"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/content#2", {
    "PatchText:#text/0": "qearly",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/global/$global_brand#4",
      "PatchWrite:err_message": "early",
      "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/fn/$fmt#0"
    }
  }]
}
;ByI

// PATCH holding ByI
{
  "$global:": {
    brand: "r"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/content#2", {
    "PatchText:#text/0": "rearly",
    "PatchSetup:": {
      "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/global/$global_brand#4",
      "PatchWrite:err_message": "early",
      "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko/fn/$fmt#0"
    }
  }]
}

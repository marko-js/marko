// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko_2*content`
{
  "$global:": {
    brand: "q"
  },
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "qearly",
    "PatchSetup:": {
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko_2_$global_brand#0:10_fmt#4": 0,
      "PatchWrite:err_message": "early",
      "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko_2/fmt"
    }
  }
}
;BgI

// PATCH holding BgI
{
  "$global:": {
    brand: "r"
  },
  "PatchCatch:#text/0": {
    "PatchText:#text/0": "rearly",
    "PatchSetup:": {
      "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko_2_$global_brand#0:10_fmt#4": 0,
      "PatchWrite:err_message": "early",
      "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-catch-error/template.marko_2/fmt"
    }
  }
}

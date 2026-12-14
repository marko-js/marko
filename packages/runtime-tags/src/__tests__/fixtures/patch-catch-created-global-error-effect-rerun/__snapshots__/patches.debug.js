// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2_$global_label#0:8_err#2`
{
  "$global:": {
    label: "g1"
  },
  "PatchCatch:#text/0": [{
    "PatchMarkedWrite:err": new Error("x"),
    "PatchText:#text/0": "g1",
    "PatchSetup:": {
      "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2_$global_label#0:8"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2*content"]
}
;BxQ

// PATCH holding BxQ
{
  "$global:": {
    label: "g2"
  },
  "PatchCatch:#text/0": [{
    "PatchMarkedWrite:err": new Error("x"),
    "PatchText:#text/0": "g2",
    "PatchSetup:": {
      "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2_$global_label#0:8"
    }
  }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-global-error-effect-rerun/template.marko_2*content"]
}

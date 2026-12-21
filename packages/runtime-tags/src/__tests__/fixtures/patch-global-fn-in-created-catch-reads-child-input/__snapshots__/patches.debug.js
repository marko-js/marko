// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/template.marko/content#1`
{
  "$global:": {
    brand: "q"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/template.marko/content#1", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "qkm",
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/tags/panel.marko/global/$global_brand#1",
        "PatchWrite:input_unit": "km",
        "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/tags/panel.marko/fn/$fmt#0"
      }
    }
  }]
}
;CYQ

// PATCH holding CYQ
{
  "$global:": {
    brand: "r"
  },
  "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/template.marko/content#1", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "rkm",
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/tags/panel.marko/global/$global_brand#1",
        "PatchWrite:input_unit": "km",
        "PatchBind:fmt": "packages/runtime-tags/src/__tests__/fixtures/patch-global-fn-in-created-catch-reads-child-input/tags/panel.marko/fn/$fmt#0"
      }
    }
  }]
}

// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1*content`
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchMarkedWrite:err_message": "x",
      "PatchSetup:": {
        "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1_input_label#0:3/subscribe": 0
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1_input_label#0:3_err_message#3/setup": "err_message"
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1*content"],
    "PatchMarkedWrite:input_error": new Error("x")
  }
}
;CAE

// PATCH holding CAE
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchMarkedWrite:err_message": "y",
      "PatchSetup:": {
        "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1_input_label#0:3/subscribe": 0
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1_input_label#0:3_err_message#3/setup": "err_message"
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko_1*content"],
    "PatchMarkedWrite:input_error": new Error("y")
  }
}

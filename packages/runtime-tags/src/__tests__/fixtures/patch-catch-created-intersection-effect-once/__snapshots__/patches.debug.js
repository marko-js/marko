// PATCH
`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/content#0`
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/content#0", {
      "PatchMarkedWrite:err_message": "x",
      "PatchSetup:": {
        "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/subscribe/input_label#2"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/setup/input_label+err_message#6": "err_message"
    }],
    "PatchMarkedWrite:input_error": new Error("x")
  }
}
;CUI

// PATCH holding CUI
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/content#0", {
      "PatchMarkedWrite:err_message": "y",
      "PatchSetup:": {
        "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/subscribe/input_label#2"
      },
      "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-intersection-effect-once/tags/panel.marko/setup/input_label+err_message#6": "err_message"
    }],
    "PatchMarkedWrite:input_error": new Error("y")
  }
}

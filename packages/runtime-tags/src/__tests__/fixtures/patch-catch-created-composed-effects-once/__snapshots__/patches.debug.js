// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_1*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1*shell;D ;<u> </u>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko_1*content packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko_1_label#0:5/subscribe`]
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchChild:#childScope/0": {
        "PatchLoop:#text/0": [{
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2/setup": "^input_error"
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2/setup": "^input_error"
        }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1*shell"],
        "PatchMarkedWrite:input_error": new Error("x")
      },
      "PatchChild:#childScope/1": {
        "PatchText:#text/0": "Error: x",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_3_text#3",
        "PatchMarkedWrite:text": "Error: x"
      },
      "PatchDynamicTag:#text/2": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko_1*content",
      "PatchSetup:": {
        "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_1_input_label#0:3/subscribe"
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_1*content"]
  }
}
;D1IC

// PATCH holding D1IC
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchChild:#childScope/0": {
        "PatchLoop:#text/0": [{
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2/setup": "^input_error"
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1_input_error#0:3_input_label#0:4_item#2/setup": "^input_error"
        }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko_1*shell"],
        "PatchMarkedWrite:input_error": new Error("y")
      },
      "PatchChild:#childScope/1": {
        "PatchText:#text/0": "Error: y",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_3_text#3",
        "PatchMarkedWrite:text": "Error: y"
      },
      "PatchDynamicTag:#text/2": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko_1*content",
      "PatchSetup:": {
        "PatchRender:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_1_input_label#0:3/subscribe"
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko_1*content"]
  }
}

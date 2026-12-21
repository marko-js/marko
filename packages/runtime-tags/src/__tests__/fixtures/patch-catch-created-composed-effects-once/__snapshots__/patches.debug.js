// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/shell#1;D ;<u> </u>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko/content#1 packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko/subscribe/label#3`]
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/content#0", {
      "PatchChild:#childScope/0": {
        "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/shell#1", {
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/setup/input_error+input_label+item#2": "^input_error"
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/setup/input_error+input_label+item#2": "^input_error"
        }],
        "PatchMarkedWrite:input_error": new Error("x")
      },
      "PatchChild:#childScope/1": {
        "PatchText:#text/0": "Error: x",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/effect/text#5",
        "PatchMarkedWrite:text": "Error: x"
      },
      "PatchDynamicTag:#text/2": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko/content#1",
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/subscribe/input_label#1"
      }
    }]
  }
}
;D1IC

// PATCH holding D1IC
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/content#0", {
      "PatchChild:#childScope/0": {
        "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/shell#1", {
          "PatchSetup:": {
            "PatchText:#text/0": 1,
            "PatchWrite:item": 1
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/setup/input_error+input_label+item#2": "^input_error"
        }, {
          "PatchSetup:": {
            "PatchText:#text/0": 2,
            "PatchWrite:item": 2
          },
          "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/rows.marko/setup/input_error+input_label+item#2": "^input_error"
        }],
        "PatchMarkedWrite:input_error": new Error("y")
      },
      "PatchChild:#childScope/1": {
        "PatchText:#text/0": "Error: y",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/effect/text#5",
        "PatchMarkedWrite:text": "Error: y"
      },
      "PatchDynamicTag:#text/2": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/template.marko/content#1",
      "PatchSetup:": {
        "PatchSetupIds:": "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-composed-effects-once/tags/panel.marko/subscribe/input_label#1"
      }
    }]
  }
}

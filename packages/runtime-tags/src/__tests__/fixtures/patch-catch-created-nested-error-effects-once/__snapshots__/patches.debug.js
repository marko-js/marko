// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_2*content`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_3*shell !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_3_message#2:6;D ;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4*shell !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4_text#4;D ;<u> </u>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_5*content !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_5_message#2:6`]
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchMarkedWrite:message": "x",
      "PatchBranch:#text/0": [{
        "PatchText:#text/0": "x"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_3*shell"],
      "PatchLoop:#text/1": [{
        "PatchMarkedWrite:text": "1:x",
        "PatchText:#text/0": "1:x",
        "PatchSetup:": {
          "PatchWrite:item": 1
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4_message#2:6_item#2/setup": "^message"
      }, {
        "PatchMarkedWrite:text": "2:x",
        "PatchText:#text/0": "2:x",
        "PatchSetup:": {
          "PatchWrite:item": 2
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4_message#2:6_item#2/setup": "^message"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4*shell"],
      "PatchChild:#childScope/2": {
        "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_5*content",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "x"
        }
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_2*content"],
    "PatchMarkedWrite:input_error": new Error("x")
  }
}
;ETwC

// PATCH holding ETwC
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": [{
      "PatchMarkedWrite:message": "y",
      "PatchBranch:#text/0": [{
        "PatchText:#text/0": "y"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_3*shell"],
      "PatchLoop:#text/1": [{
        "PatchMarkedWrite:text": "1:y",
        "PatchText:#text/0": "1:y",
        "PatchSetup:": {
          "PatchWrite:item": 1
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4_message#2:6_item#2/setup": "^message"
      }, {
        "PatchMarkedWrite:text": "2:y",
        "PatchText:#text/0": "2:y",
        "PatchSetup:": {
          "PatchWrite:item": 2
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4_message#2:6_item#2/setup": "^message"
      }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_4*shell"],
      "PatchChild:#childScope/2": {
        "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_5*content",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "y"
        }
      }
    }, "packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko_2*content"],
    "PatchMarkedWrite:input_error": new Error("y")
  }
}

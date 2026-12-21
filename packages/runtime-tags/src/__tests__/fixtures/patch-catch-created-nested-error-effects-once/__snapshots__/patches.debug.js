// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#2`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#11 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/effect/message#3;D ;<i> </i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#13 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/effect/text#4;D ;<u> </u>`, `packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#6 !packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/effect/message#7`]
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#2", {
      "PatchMarkedWrite:message": "x",
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#11", {
        "PatchText:#text/0": "x"
      }],
      "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#13", {
        "PatchMarkedWrite:text": "1:x",
        "PatchText:#text/0": "1:x",
        "PatchSetup:": {
          "PatchWrite:item": 1
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/setup/message+item#15": "^message"
      }, {
        "PatchMarkedWrite:text": "2:x",
        "PatchText:#text/0": "2:x",
        "PatchSetup:": {
          "PatchWrite:item": 2
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/setup/message+item#15": "^message"
      }],
      "PatchChild:#childScope/2": {
        "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#6",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "x"
        }
      }
    }],
    "PatchMarkedWrite:input_error": new Error("x")
  }
}
;ER4g

// PATCH holding ER4g
{
  "PatchChild:#childScope/1": {
    "PatchCatch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#2", {
      "PatchMarkedWrite:message": "y",
      "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#11", {
        "PatchText:#text/0": "y"
      }],
      "PatchLoop:#text/1": ["packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/shell#13", {
        "PatchMarkedWrite:text": "1:y",
        "PatchText:#text/0": "1:y",
        "PatchSetup:": {
          "PatchWrite:item": 1
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/setup/message+item#15": "^message"
      }, {
        "PatchMarkedWrite:text": "2:y",
        "PatchText:#text/0": "2:y",
        "PatchSetup:": {
          "PatchWrite:item": 2
        },
        "PatchRender:packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/setup/message+item#15": "^message"
      }],
      "PatchChild:#childScope/2": {
        "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-catch-created-nested-error-effects-once/tags/panel.marko/content#6",
        "PatchChild:BranchScopes:#text/0": {
          "PatchText:#text/0": "y"
        }
      }
    }],
    "PatchMarkedWrite:input_error": new Error("y")
  }
}

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/notice.marko !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/notice.marko/effect#0; b%;<button>dismiss</button><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/content#0`]
{
  "PatchChild:#childScope/0": {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/notice.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/content#0",
        "PatchChild:BranchScopes:#text/1": {
          "PatchText:#text/0": "b",
          "PatchSetup:": {
            "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/subscribe/input_note#1"
          }
        }
      }
    },
    "PatchMarkedWrite:input_note": "b",
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/subscribers/input_note#2": "input_note"
  }
}
;CQU

// PATCH holding CQU
{
  "PatchChild:#childScope/0": {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/notice.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchSetup:": {
        "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/content#0",
        "PatchChild:BranchScopes:#text/1": {
          "PatchText:#text/0": "c",
          "PatchSetup:": {
            "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/subscribe/input_note#1"
          }
        }
      }
    },
    "PatchMarkedWrite:input_note": "c",
    "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-keeps-content-in-state/tags/panel.marko/subscribers/input_note#2": "input_note"
  }
}

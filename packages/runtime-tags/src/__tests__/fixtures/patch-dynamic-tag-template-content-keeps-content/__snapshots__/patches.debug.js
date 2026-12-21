// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/box.marko;D%;<section><!></section>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/content#0 !packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/effect#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/content#0`]
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko",
  "PatchChild:BranchScopes:#text/0": {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/box.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchSetup:": {
          "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/content#0",
          "PatchChild:BranchScopes:#text/1": {
            "PatchText:#text/0": "b",
            "PatchSetup:": {
              "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/subscribe/input_note#1"
            }
          }
        }
      }
    }
  },
  "PatchMarkedWrite:input_note": "b",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/subscribers/input_note#3": "input_note"
}
;DSc

// PATCH holding DSc
{
  "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko",
  "PatchChild:BranchScopes:#text/0": {
    "PatchDynamicTag:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/box.marko", "packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/content#0"],
    "PatchChild:BranchScopes:#text/0": {
      "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/tags/frame.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchSetup:": {
          "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/content#0",
          "PatchChild:BranchScopes:#text/1": {
            "PatchText:#text/0": "c",
            "PatchSetup:": {
              "PatchSetupIds:": "join,packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/subscribe/input_note#1"
            }
          }
        }
      }
    }
  },
  "PatchMarkedWrite:input_note": "c",
  "PatchSubscribers:packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-template-content-keeps-content/template.marko/subscribers/input_note#3": "input_note"
}

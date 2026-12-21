// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-b.marko/content#0`, `packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/wrap.marko/shell#0;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-a.marko !packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-a.marko/effect#0; D l/b/b%c&%c&b;<button> </button><!><!><!><!><!><!><!>`]
{
  "PatchChild:#childScope/0": {
    "PatchChild:#childScope/2": {
      "PatchChild:#childScope/0": {
        "PatchBranch:#text/0": [_.a = "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/wrap.marko/shell#0", {
          "PatchDynamicTag:#text/0": _.b = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-b.marko/content#0",
          "PatchChild:BranchScopes:#text/0": {
            "PatchSetup:": {
              "PatchText:#text/0": 1
            }
          }
        }]
      },
      "PatchBranch:#text/1": [, {
        "PatchDynamicTag:#text/0": "packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-a.marko",
        "PatchChild:BranchScopes:#text/0": {
          "PatchChild:#childScope/2": {
            "PatchChild:#childScope/0": {
              "PatchBranch:#text/0": [_.a, {
                "PatchDynamicTag:#text/0": _.b,
                "PatchChild:BranchScopes:#text/0": {
                  "PatchText:#text/0": 0
                }
              }]
            },
            "PatchBranch:#text/1": 0
          },
          "PatchSetupValues:": {
            "PatchFill:packages/runtime-tags/src/__tests__/fixtures/patch-template-cycle-registered-content-shell/tags/tree-a.marko/fill/count#1": 0
          }
        }
      }]
    }
  }
}
;DyU

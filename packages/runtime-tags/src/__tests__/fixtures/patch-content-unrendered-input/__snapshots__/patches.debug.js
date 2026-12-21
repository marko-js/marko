// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#1`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/panel.marko/shell#0;D ;<li> </li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/gate.marko/shell#0;b%;<!><!><!>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#5`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/wrapper.marko/shell#0;b%;<!><!><!>`]
{
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/gate.marko/shell#0", {
      "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#1",
      "PatchChild:BranchScopes:#text/0": {
        "PatchChild:#childScope/0": {
          "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/panel.marko/shell#0", {
            "PatchText:#text/0": "SHOWN_r2"
          }]
        }
      }
    }]
  },
  "PatchChild:#childScope/3": {
    "PatchBranch:#div/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/wrapper.marko/shell#0", {
      "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#5",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "SHOWN_body2"
      }
    }]
  }
}
;F1IF

// PATCH holding F1IF
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#3`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/gate.marko/shell#2;b%;<!><!><!>`]
{
  "PatchChild:#childScope/2": {
    "PatchBranch:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/tags/gate.marko/shell#2", {
      "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-unrendered-input/template.marko/content#3",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "SHOWN_g3"
      }
    }, 1]
  },
  "PatchChild:#childScope/3": {
    "PatchBranch:#div/0": 0
  }
}
;F1YH

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/content#0 !packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/effect#2; D l ;<button> </button><span></span>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/tags/menu.marko/shell#0;b%;<!><!><!>`]
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/tags/menu.marko/shell#0", {
      "PatchDynamicTag:#text/0": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:x_name": "B",
        "PatchAttr:#button/0 class": "b1",
        "PatchText:#text/1": "B",
        "PatchEffect:": "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/effect/x_name#1"
      }
    }]
  }
}
;CQo

// PATCH holding CQo
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#text/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/tags/menu.marko/shell#0", {
      "PatchDynamicTag:#text/0": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:x_name": "C",
        "PatchAttr:#button/0 class": "b1",
        "PatchText:#text/1": "C",
        "PatchEffect:": _.b = "packages/runtime-tags/src/__tests__/fixtures/patch-content-loop-local-handler/template.marko/effect/x_name#1"
      }
    }, {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchMarkedWrite:x_name": "D",
        "PatchAttr:#button/0 class": "b2",
        "PatchText:#text/1": "D",
        "PatchEffect:": _.b
      }
    }]
  }
}

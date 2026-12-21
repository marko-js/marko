// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/template.marko/content#2;D ;<em> <input></em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/tags/layout.marko/shell#0;D%b%;<li><!><!></li>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/template.marko/content#4;D ;<p> <input></p>`, `packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/tags/layout.marko/shell#2;D%b%;<li><!><!></li>`]
{
  "PatchChild:#childScope/0": {
    "PatchText:#text/0": "t",
    "PatchChild:BranchScopes:#text/1": {
      "PatchText:#text/0": "x"
    },
    "PatchChild:BranchScopes:#text/2": {
      "PatchText:#text/0": "x"
    },
    "PatchLoop:#ul/3": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/tags/layout.marko/shell#0", {
      "PatchText:#text/0": 1,
      "PatchDynamicTag:#text/1": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/template.marko/content#2",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "x"
      }
    }, {
      "PatchText:#text/0": 2,
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "x"
      }
    }],
    "PatchLoop:#ol/4": ["packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/tags/layout.marko/shell#2", {
      "PatchText:#text/0": 1,
      "PatchDynamicTag:#text/1": _.b = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-dynamic-tag-content-rows/template.marko/content#4",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "x"
      }
    }, {
      "PatchText:#text/0": 2,
      "PatchDynamicTag:#text/1": _.b,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "x"
      }
    }]
  }
}
;D2Y

// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/template.marko/content#0;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/tags/card/index.marko/shell#0;D%b%;<li><!><!></li>`]
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/tags/card/index.marko/shell#0", {
      "PatchText:#text/0": 1,
      "PatchDynamicTag:#text/1": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "y"
      }
    }, {
      "PatchText:#text/0": 2,
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "y"
      }
    }]
  }
}
;CQo

// PATCH holding CQo
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/tags/card/index.marko/shell#0", {
      "PatchText:#text/0": 1,
      "PatchDynamicTag:#text/1": "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "z"
      }
    }]
  }
}

// PATCH holding CQo
{
  "PatchChild:#childScope/0": {
    "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/tags/card/index.marko/shell#0", {
      "PatchText:#text/0": 1,
      "PatchDynamicTag:#text/1": _.a = "^^^packages/runtime-tags/src/__tests__/fixtures/patch-content-child-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "w"
      }
    }, {
      "PatchText:#text/0": 2,
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "w"
      }
    }, {
      "PatchText:#text/0": 3,
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "w"
      }
    }]
  }
}

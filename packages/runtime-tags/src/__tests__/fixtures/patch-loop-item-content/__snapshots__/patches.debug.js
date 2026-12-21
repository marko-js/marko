// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/content#0;D ;<em> </em>`, `packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/shell#2;D/D l%c&l;<li><b> </b><!><!></li>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "c",
      "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "3"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "b",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "4"
      }
    }
  }]
}
;CQw

// PATCH holding CQw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "f",
      "PatchDynamicTag:#text/1": "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "6"
      }
    }
  }]
}

// PATCH holding CQw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "c",
      "PatchDynamicTag:#text/1": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-loop-item-content/template.marko/content#0",
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "3"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "b",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "4"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchText:#text/0": "e",
      "PatchDynamicTag:#text/1": _.a,
      "PatchChild:BranchScopes:#text/1": {
        "PatchText:#text/0": "5"
      }
    }
  }]
}

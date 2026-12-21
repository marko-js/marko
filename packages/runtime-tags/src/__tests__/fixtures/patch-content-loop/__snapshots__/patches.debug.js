// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/content#0;D ;<b> </b>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/shell#2;D/b%c&l;<li><!><!><!></li>`]
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "c"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "b"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "d"
      }
    }
  }]
}
;CQw

// PATCH holding CQw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "e"
      }
    }
  }]
}

// PATCH holding CQw
{
  "PatchLoop:#ul/0": []
}

// PATCH holding CQw
{
  "PatchLoop:#ul/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/shell#2", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-loop/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "f"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "g"
      }
    }
  }]
}

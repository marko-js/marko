// PATCH
[`packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/content#0;D%c%c%;<i><!>:<!>:<!></i>`, `packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/shell#3;/D%l&;<section><!></section>`]
{
  "$global:": {
    brand: "Acme"
  },
  "PatchLoop:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "Acme",
        "PatchText:#text/1": "q",
        "PatchText:#text/2": "a"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "Acme",
        "PatchText:#text/1": "q",
        "PatchText:#text/2": "b"
      }
    }
  }]
}
;CQw

// PATCH holding CQw
{
  "$global:": {
    brand: "Zed"
  },
  "PatchLoop:#main/0": ["packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/shell#3", {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a = "^^packages/runtime-tags/src/__tests__/fixtures/patch-content-closure-mix/template.marko/content#0",
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "Zed",
        "PatchText:#text/1": "q",
        "PatchText:#text/2": "a"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "Zed",
        "PatchText:#text/1": "q",
        "PatchText:#text/2": "c"
      }
    }
  }, {
    "PatchChild:#childScope/0": {
      "PatchDynamicTag:#text/0": _.a,
      "PatchChild:BranchScopes:#text/0": {
        "PatchText:#text/0": "Zed",
        "PatchText:#text/1": "q",
        "PatchText:#text/2": "d"
      }
    }
  }]
}
